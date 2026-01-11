/**
 * PARALLEL EXECUTOR - MANDATORY PRIMARY EXECUTION MODE
 * =====================================================
 * This module enforces parallel instance execution as the PRIMARY standard.
 * All operations MUST use this executor. Sequential execution is FORBIDDEN.
 * 
 * SYSTEM LAW: Parallel execution is MANDATORY, not optional.
 */

import { EventEmitter } from 'events';

// ============================================================================
// PARALLEL EXECUTION CONFIGURATION
// ============================================================================

export const PARALLEL_CONFIG = {
  // MANDATORY: Always use parallel execution
  PARALLEL_MANDATORY: true,
  
  // Maximum concurrent instances
  MAX_INSTANCES: 2000,
  
  // Default batch size for parallel operations
  DEFAULT_BATCH_SIZE: 50,
  
  // Timeout per instance (ms)
  INSTANCE_TIMEOUT: 30000,
  
  // Auto-scale threshold
  AUTO_SCALE_THRESHOLD: 0.8,
  
  // Retry configuration
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
  
  // Health check interval (ms)
  HEALTH_CHECK_INTERVAL: 5000,
};

// ============================================================================
// PARALLEL EXECUTION TRIGGER - MANDATORY PRIMARY
// ============================================================================

/**
 * MANDATORY PARALLEL TRIGGER
 * This trigger MUST be called before ANY operation.
 * It enforces parallel execution as the primary mode.
 */
export class ParallelTrigger {
  private static instance: ParallelTrigger;
  private isActive: boolean = false;
  private instanceCount: number = 0;
  private eventBus: EventEmitter;

  private constructor() {
    this.eventBus = new EventEmitter();
    this.eventBus.setMaxListeners(PARALLEL_CONFIG.MAX_INSTANCES);
    this.activate();
  }

  static getInstance(): ParallelTrigger {
    if (!ParallelTrigger.instance) {
      ParallelTrigger.instance = new ParallelTrigger();
    }
    return ParallelTrigger.instance;
  }

  /**
   * ACTIVATE PARALLEL MODE - MANDATORY
   * This is called automatically on system initialization.
   */
  activate(): void {
    this.isActive = true;
    console.log('[PARALLEL] ✓ Parallel execution mode ACTIVATED - PRIMARY STANDARD');
    this.eventBus.emit('parallel:activated');
  }

  /**
   * CHECK IF PARALLEL MODE IS ACTIVE
   * Will throw error if not active - parallel is MANDATORY.
   */
  enforceParallel(): void {
    if (!this.isActive) {
      throw new Error('[PARALLEL] FATAL: Parallel execution is MANDATORY. System cannot operate in sequential mode.');
    }
  }

  /**
   * GET CURRENT INSTANCE COUNT
   */
  getInstanceCount(): number {
    return this.instanceCount;
  }

  /**
   * INCREMENT INSTANCE COUNT
   */
  incrementInstances(count: number = 1): void {
    this.instanceCount += count;
    this.eventBus.emit('parallel:instances', this.instanceCount);
  }

  /**
   * DECREMENT INSTANCE COUNT
   */
  decrementInstances(count: number = 1): void {
    this.instanceCount = Math.max(0, this.instanceCount - count);
    this.eventBus.emit('parallel:instances', this.instanceCount);
  }

  /**
   * SUBSCRIBE TO PARALLEL EVENTS
   */
  on(event: string, callback: (...args: unknown[]) => void): void {
    this.eventBus.on(event, callback);
  }
}

// ============================================================================
// PARALLEL MAP EXECUTOR
// ============================================================================

export interface ParallelTask<T, R> {
  id: string;
  input: T;
  execute: (input: T) => Promise<R>;
  priority?: number;
  timeout?: number;
  retries?: number;
}

export interface ParallelResult<R> {
  id: string;
  success: boolean;
  result?: R;
  error?: string;
  duration: number;
  retryCount: number;
}

export interface ParallelBatchResult<R> {
  total: number;
  successful: number;
  failed: number;
  results: ParallelResult<R>[];
  totalDuration: number;
}

/**
 * PARALLEL MAP EXECUTOR
 * Executes tasks in parallel with automatic scaling and error handling.
 */
export class ParallelMapExecutor {
  private trigger: ParallelTrigger;
  private activePromises: Map<string, Promise<unknown>> = new Map();

  constructor() {
    this.trigger = ParallelTrigger.getInstance();
  }

  /**
   * EXECUTE TASKS IN PARALLEL - PRIMARY METHOD
   * This is the MANDATORY way to execute multiple tasks.
   */
  async executeParallel<T, R>(
    tasks: ParallelTask<T, R>[],
    options: {
      batchSize?: number;
      onProgress?: (completed: number, total: number) => void;
      onTaskComplete?: (result: ParallelResult<R>) => void;
    } = {}
  ): Promise<ParallelBatchResult<R>> {
    // ENFORCE PARALLEL MODE
    this.trigger.enforceParallel();

    const startTime = Date.now();
    const batchSize = options.batchSize || PARALLEL_CONFIG.DEFAULT_BATCH_SIZE;
    const results: ParallelResult<R>[] = [];
    let completed = 0;

    // Sort by priority if specified
    const sortedTasks = [...tasks].sort((a, b) => (b.priority || 0) - (a.priority || 0));

    // Process in batches
    for (let i = 0; i < sortedTasks.length; i += batchSize) {
      const batch = sortedTasks.slice(i, i + batchSize);
      this.trigger.incrementInstances(batch.length);

      const batchPromises = batch.map(async (task) => {
        const taskStart = Date.now();
        let retryCount = 0;
        const maxRetries = task.retries ?? PARALLEL_CONFIG.MAX_RETRIES;

        while (retryCount <= maxRetries) {
          try {
            const result = await Promise.race([
              task.execute(task.input),
              new Promise<never>((_, reject) => 
                setTimeout(() => reject(new Error('Task timeout')), 
                  task.timeout || PARALLEL_CONFIG.INSTANCE_TIMEOUT)
              )
            ]);

            const taskResult: ParallelResult<R> = {
              id: task.id,
              success: true,
              result,
              duration: Date.now() - taskStart,
              retryCount,
            };

            if (options.onTaskComplete) {
              options.onTaskComplete(taskResult);
            }

            return taskResult;
          } catch (error) {
            retryCount++;
            if (retryCount > maxRetries) {
              const taskResult: ParallelResult<R> = {
                id: task.id,
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
                duration: Date.now() - taskStart,
                retryCount: retryCount - 1,
              };

              if (options.onTaskComplete) {
                options.onTaskComplete(taskResult);
              }

              return taskResult;
            }
            await new Promise(resolve => setTimeout(resolve, PARALLEL_CONFIG.RETRY_DELAY * retryCount));
          }
        }

        // Should never reach here, but TypeScript needs it
        return {
          id: task.id,
          success: false,
          error: 'Max retries exceeded',
          duration: Date.now() - taskStart,
          retryCount: maxRetries,
        } as ParallelResult<R>;
      });

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
      completed += batch.length;
      this.trigger.decrementInstances(batch.length);

      if (options.onProgress) {
        options.onProgress(completed, sortedTasks.length);
      }
    }

    const successful = results.filter(r => r.success).length;

    return {
      total: tasks.length,
      successful,
      failed: tasks.length - successful,
      results,
      totalDuration: Date.now() - startTime,
    };
  }

  /**
   * EXECUTE SINGLE TASK WITH PARALLEL CONTEXT
   * Even single tasks run within the parallel framework.
   */
  async executeSingle<T, R>(
    input: T,
    execute: (input: T) => Promise<R>,
    options: { timeout?: number; retries?: number } = {}
  ): Promise<ParallelResult<R>> {
    const task: ParallelTask<T, R> = {
      id: `single-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      input,
      execute,
      timeout: options.timeout,
      retries: options.retries,
    };

    const result = await this.executeParallel([task]);
    return result.results[0];
  }

  /**
   * MAP FUNCTION - PARALLEL ARRAY PROCESSING
   * Replaces Array.map() with parallel execution.
   */
  async map<T, R>(
    items: T[],
    mapper: (item: T, index: number) => Promise<R>,
    options: { batchSize?: number } = {}
  ): Promise<R[]> {
    const tasks: ParallelTask<{ item: T; index: number }, R>[] = items.map((item, index) => ({
      id: `map-${index}`,
      input: { item, index },
      execute: async ({ item, index }) => mapper(item, index),
    }));

    const result = await this.executeParallel(tasks, options);
    return result.results
      .sort((a, b) => parseInt(a.id.split('-')[1]) - parseInt(b.id.split('-')[1]))
      .map(r => r.result as R);
  }

  /**
   * FILTER FUNCTION - PARALLEL ARRAY FILTERING
   */
  async filter<T>(
    items: T[],
    predicate: (item: T, index: number) => Promise<boolean>,
    options: { batchSize?: number } = {}
  ): Promise<T[]> {
    const tasks: ParallelTask<{ item: T; index: number }, boolean>[] = items.map((item, index) => ({
      id: `filter-${index}`,
      input: { item, index },
      execute: async ({ item, index }) => predicate(item, index),
    }));

    const result = await this.executeParallel(tasks, options);
    return items.filter((_, index) => {
      const taskResult = result.results.find(r => r.id === `filter-${index}`);
      return taskResult?.success && taskResult.result;
    });
  }

  /**
   * REDUCE FUNCTION - PARALLEL REDUCTION
   */
  async reduce<T, R>(
    items: T[],
    reducer: (accumulator: R, item: T, index: number) => Promise<R>,
    initialValue: R,
    options: { batchSize?: number } = {}
  ): Promise<R> {
    // For reduce, we process in chunks and merge results
    const batchSize = options.batchSize || PARALLEL_CONFIG.DEFAULT_BATCH_SIZE;
    let accumulator = initialValue;

    for (let i = 0; i < items.length; i += batchSize) {
      const batch = items.slice(i, i + batchSize);
      const tasks: ParallelTask<{ item: T; index: number; acc: R }, R>[] = batch.map((item, batchIndex) => ({
        id: `reduce-${i + batchIndex}`,
        input: { item, index: i + batchIndex, acc: accumulator },
        execute: async ({ item, index, acc }) => reducer(acc, item, index),
      }));

      const result = await this.executeParallel(tasks);
      // Take the last successful result as the new accumulator
      const lastSuccess = result.results.filter(r => r.success).pop();
      if (lastSuccess?.result !== undefined) {
        accumulator = lastSuccess.result;
      }
    }

    return accumulator;
  }
}

// ============================================================================
// PARALLEL WORKFLOW ORCHESTRATOR
// ============================================================================

export interface WorkflowStep<T = unknown, R = unknown> {
  id: string;
  name: string;
  execute: (input: T) => Promise<R>;
  dependsOn?: string[];
  parallel?: boolean;
}

export interface WorkflowResult {
  success: boolean;
  steps: {
    id: string;
    name: string;
    success: boolean;
    result?: unknown;
    error?: string;
    duration: number;
  }[];
  totalDuration: number;
}

/**
 * PARALLEL WORKFLOW ORCHESTRATOR
 * Orchestrates complex workflows with parallel step execution.
 */
export class ParallelWorkflowOrchestrator {
  private executor: ParallelMapExecutor;
  private trigger: ParallelTrigger;

  constructor() {
    this.executor = new ParallelMapExecutor();
    this.trigger = ParallelTrigger.getInstance();
  }

  /**
   * EXECUTE WORKFLOW WITH PARALLEL STEPS
   */
  async executeWorkflow(
    steps: WorkflowStep[],
    initialInput: unknown = {}
  ): Promise<WorkflowResult> {
    this.trigger.enforceParallel();

    const startTime = Date.now();
    const results: WorkflowResult['steps'] = [];
    const completedSteps = new Map<string, unknown>();

    // Build dependency graph
    const dependencyGraph = new Map<string, Set<string>>();
    steps.forEach(step => {
      dependencyGraph.set(step.id, new Set(step.dependsOn || []));
    });

    // Execute steps respecting dependencies
    while (completedSteps.size < steps.length) {
      // Find steps that can be executed (all dependencies met)
      const readySteps = steps.filter(step => {
        if (completedSteps.has(step.id)) return false;
        const deps = dependencyGraph.get(step.id) || new Set();
        return Array.from(deps).every(dep => completedSteps.has(dep));
      });

      if (readySteps.length === 0 && completedSteps.size < steps.length) {
        throw new Error('Workflow deadlock detected - circular dependencies');
      }

      // Execute ready steps in parallel
      const tasks: ParallelTask<WorkflowStep, unknown>[] = readySteps.map(step => ({
        id: step.id,
        input: step,
        execute: async (s) => {
          // Gather inputs from dependencies
          const depInputs: Record<string, unknown> = {};
          (s.dependsOn || []).forEach(depId => {
            depInputs[depId] = completedSteps.get(depId);
          });

          const input = { ...(initialInput as Record<string, unknown>), ...depInputs };
          return s.execute(input);
        },
      }));

      const batchResult = await this.executor.executeParallel(tasks);

      // Record results
      batchResult.results.forEach(result => {
        const step = readySteps.find(s => s.id === result.id)!;
        results.push({
          id: step.id,
          name: step.name,
          success: result.success,
          result: result.result,
          error: result.error,
          duration: result.duration,
        });

        if (result.success) {
          completedSteps.set(step.id, result.result);
        }
      });
    }

    return {
      success: results.every(r => r.success),
      steps: results,
      totalDuration: Date.now() - startTime,
    };
  }
}

// ============================================================================
// GLOBAL PARALLEL EXECUTOR INSTANCE
// ============================================================================

// Initialize the parallel trigger immediately
export const parallelTrigger = ParallelTrigger.getInstance();

// Create global executor instance
export const parallelExecutor = new ParallelMapExecutor();

// Create global workflow orchestrator
export const parallelWorkflow = new ParallelWorkflowOrchestrator();

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * PARALLEL MAP - Drop-in replacement for Array.map()
 */
export async function parallelMap<T, R>(
  items: T[],
  mapper: (item: T, index: number) => Promise<R>,
  options?: { batchSize?: number }
): Promise<R[]> {
  return parallelExecutor.map(items, mapper, options);
}

/**
 * PARALLEL FILTER - Drop-in replacement for Array.filter()
 */
export async function parallelFilter<T>(
  items: T[],
  predicate: (item: T, index: number) => Promise<boolean>,
  options?: { batchSize?: number }
): Promise<T[]> {
  return parallelExecutor.filter(items, predicate, options);
}

/**
 * PARALLEL FOR EACH - Execute function for each item in parallel
 */
export async function parallelForEach<T>(
  items: T[],
  callback: (item: T, index: number) => Promise<void>,
  options?: { batchSize?: number }
): Promise<void> {
  await parallelExecutor.map(items, callback, options);
}

/**
 * PARALLEL ALL - Execute multiple promises in parallel with tracking
 */
export async function parallelAll<T>(
  promises: (() => Promise<T>)[],
  options?: { batchSize?: number }
): Promise<T[]> {
  return parallelExecutor.map(promises, async (fn) => fn(), options);
}

// ============================================================================
// SYSTEM INITIALIZATION
// ============================================================================

console.log('[PARALLEL] ═══════════════════════════════════════════════════════');
console.log('[PARALLEL] MANDATORY PARALLEL EXECUTION MODE INITIALIZED');
console.log('[PARALLEL] Max Instances:', PARALLEL_CONFIG.MAX_INSTANCES);
console.log('[PARALLEL] Default Batch Size:', PARALLEL_CONFIG.DEFAULT_BATCH_SIZE);
console.log('[PARALLEL] Sequential execution is FORBIDDEN');
console.log('[PARALLEL] ═══════════════════════════════════════════════════════');
