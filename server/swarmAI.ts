/**
 * Infinity X AI - Swarm AI Framework
 * 
 * Coordinates multiple AI agents working in parallel:
 * - Agent spawning and lifecycle management
 * - Task distribution and load balancing
 * - Result aggregation and consensus
 * - Fault tolerance and recovery
 * 
 * Based on FAANG-level enterprise patterns
 */

import { invokeLLM } from "./_core/llm";

// ============ Types ============

export interface SwarmAgent {
  id: string;
  name: string;
  role: string;
  status: "idle" | "working" | "completed" | "failed";
  capabilities: string[];
  currentTask?: SwarmTask;
  results: SwarmResult[];
  createdAt: Date;
  lastActiveAt: Date;
}

export interface SwarmTask {
  id: string;
  type: string;
  prompt: string;
  priority: number;
  assignedAgentId?: string;
  status: "pending" | "assigned" | "processing" | "completed" | "failed";
  result?: unknown;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface SwarmResult {
  taskId: string;
  agentId: string;
  output: unknown;
  confidence: number;
  processingTime: number;
  timestamp: Date;
}

export interface SwarmConsensus {
  taskId: string;
  results: SwarmResult[];
  consensusValue: unknown;
  agreementScore: number;
  method: "majority" | "weighted" | "unanimous";
}

export interface SwarmConfig {
  maxAgents: number;
  consensusThreshold: number;
  taskTimeout: number;
  retryAttempts: number;
  loadBalancing: "round-robin" | "least-loaded" | "capability-match";
}

// ============ Default Configuration ============

const DEFAULT_CONFIG: SwarmConfig = {
  maxAgents: 10,
  consensusThreshold: 0.7,
  taskTimeout: 30000,
  retryAttempts: 3,
  loadBalancing: "capability-match",
};

// ============ Swarm Manager ============

export class SwarmManager {
  private agents: Map<string, SwarmAgent> = new Map();
  private taskQueue: SwarmTask[] = [];
  private config: SwarmConfig;
  private isRunning: boolean = false;

  constructor(config: Partial<SwarmConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  // Agent Management
  spawnAgent(name: string, role: string, capabilities: string[]): SwarmAgent {
    if (this.agents.size >= this.config.maxAgents) {
      throw new Error(`Maximum agent limit (${this.config.maxAgents}) reached`);
    }

    const agent: SwarmAgent = {
      id: `agent-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      role,
      status: "idle",
      capabilities,
      results: [],
      createdAt: new Date(),
      lastActiveAt: new Date(),
    };

    this.agents.set(agent.id, agent);
    return agent;
  }

  terminateAgent(agentId: string): boolean {
    return this.agents.delete(agentId);
  }

  getAgent(agentId: string): SwarmAgent | undefined {
    return this.agents.get(agentId);
  }

  getAllAgents(): SwarmAgent[] {
    return Array.from(this.agents.values());
  }

  getIdleAgents(): SwarmAgent[] {
    return this.getAllAgents().filter(a => a.status === "idle");
  }

  // Task Management
  async submitTask(type: string, prompt: string, priority: number = 5): Promise<SwarmTask> {
    const task: SwarmTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      prompt,
      priority,
      status: "pending",
      createdAt: new Date(),
    };

    this.taskQueue.push(task);
    this.taskQueue.sort((a, b) => b.priority - a.priority);

    if (this.isRunning) {
      await this.processNextTask();
    }

    return task;
  }

  private selectAgentForTask(task: SwarmTask): SwarmAgent | undefined {
    const idleAgents = this.getIdleAgents();
    if (idleAgents.length === 0) return undefined;

    switch (this.config.loadBalancing) {
      case "round-robin":
        return idleAgents[0];
      
      case "least-loaded":
        return idleAgents.reduce((min, agent) => 
          agent.results.length < min.results.length ? agent : min
        );
      
      case "capability-match":
        return idleAgents.find(agent => 
          agent.capabilities.some(cap => task.type.toLowerCase().includes(cap.toLowerCase()))
        ) || idleAgents[0];
      
      default:
        return idleAgents[0];
    }
  }

  private async processNextTask(): Promise<void> {
    const task = this.taskQueue.find(t => t.status === "pending");
    if (!task) return;

    const agent = this.selectAgentForTask(task);
    if (!agent) return;

    task.status = "assigned";
    task.assignedAgentId = agent.id;
    agent.status = "working";
    agent.currentTask = task;
    agent.lastActiveAt = new Date();

    try {
      const startTime = Date.now();
      
      const response = await invokeLLM({
        messages: [
          { role: "system", content: `You are ${agent.name}, a ${agent.role} AI agent. Execute the following task with precision.` },
          { role: "user", content: task.prompt },
        ],
      });

      const processingTime = Date.now() - startTime;
      const output = response.choices?.[0]?.message?.content || "";

      const result: SwarmResult = {
        taskId: task.id,
        agentId: agent.id,
        output,
        confidence: 0.9,
        processingTime,
        timestamp: new Date(),
      };

      agent.results.push(result);
      task.result = output;
      task.status = "completed";
      task.completedAt = new Date();
      agent.status = "idle";
      agent.currentTask = undefined;

    } catch (error) {
      task.status = "failed";
      task.error = error instanceof Error ? error.message : "Unknown error";
      agent.status = "idle";
      agent.currentTask = undefined;
    }
  }

  // Parallel Execution
  async executeParallel(tasks: Array<{ type: string; prompt: string }>): Promise<SwarmResult[]> {
    const submittedTasks = await Promise.all(
      tasks.map((t, i) => this.submitTask(t.type, t.prompt, 10 - i))
    );

    // Process all tasks
    await Promise.all(submittedTasks.map(() => this.processNextTask()));

    // Collect results
    const results: SwarmResult[] = [];
    for (const agent of Array.from(this.agents.values())) {
      results.push(...agent.results.filter(r => 
        submittedTasks.some(t => t.id === r.taskId)
      ));
    }

    return results;
  }

  // Consensus Building
  async buildConsensus(
    taskId: string,
    method: "majority" | "weighted" | "unanimous" = "majority"
  ): Promise<SwarmConsensus> {
    const results = this.getAllAgents()
      .flatMap(a => a.results)
      .filter(r => r.taskId === taskId);

    if (results.length === 0) {
      throw new Error(`No results found for task ${taskId}`);
    }

    let consensusValue: unknown;
    let agreementScore: number;

    switch (method) {
      case "unanimous":
        const allSame = results.every(r => 
          JSON.stringify(r.output) === JSON.stringify(results[0].output)
        );
        consensusValue = allSame ? results[0].output : null;
        agreementScore = allSame ? 1.0 : 0.0;
        break;

      case "weighted":
        const weightedResults = results.map(r => ({
          output: r.output,
          weight: r.confidence,
        }));
        const totalWeight = weightedResults.reduce((sum, r) => sum + r.weight, 0);
        consensusValue = weightedResults.reduce((best, r) => 
          r.weight > best.weight ? r : best
        ).output;
        agreementScore = weightedResults.filter(r => 
          JSON.stringify(r.output) === JSON.stringify(consensusValue)
        ).reduce((sum, r) => sum + r.weight, 0) / totalWeight;
        break;

      case "majority":
      default:
        const outputCounts = new Map<string, { output: unknown; count: number }>();
        for (const r of results as SwarmResult[]) {
          const key = JSON.stringify(r.output);
          const existing = outputCounts.get(key);
          if (existing) {
            existing.count++;
          } else {
            outputCounts.set(key, { output: r.output, count: 1 });
          }
        }
        const majority = Array.from(outputCounts.values()).reduce((max, curr) => 
          curr.count > max.count ? curr : max
        );
        consensusValue = majority.output;
        agreementScore = majority.count / results.length;
        break;
    }

    return {
      taskId,
      results,
      consensusValue,
      agreementScore,
      method,
    };
  }

  // Swarm Control
  start(): void {
    this.isRunning = true;
  }

  stop(): void {
    this.isRunning = false;
  }

  getStatus(): {
    isRunning: boolean;
    totalAgents: number;
    idleAgents: number;
    workingAgents: number;
    pendingTasks: number;
    completedTasks: number;
  } {
    const agents = this.getAllAgents();
    return {
      isRunning: this.isRunning,
      totalAgents: agents.length,
      idleAgents: agents.filter(a => a.status === "idle").length,
      workingAgents: agents.filter(a => a.status === "working").length,
      pendingTasks: this.taskQueue.filter(t => t.status === "pending").length,
      completedTasks: this.taskQueue.filter(t => t.status === "completed").length,
    };
  }
}

// ============ Pre-configured Swarm Templates ============

export function createAnalysisSwarm(): SwarmManager {
  const swarm = new SwarmManager({ maxAgents: 5, loadBalancing: "capability-match" });
  
  swarm.spawnAgent("Analyst-1", "Data Analyst", ["data", "analysis", "metrics"]);
  swarm.spawnAgent("Analyst-2", "Market Analyst", ["market", "trends", "forecast"]);
  swarm.spawnAgent("Analyst-3", "Risk Analyst", ["risk", "compliance", "security"]);
  swarm.spawnAgent("Analyst-4", "Financial Analyst", ["finance", "budget", "roi"]);
  swarm.spawnAgent("Analyst-5", "Strategic Analyst", ["strategy", "planning", "optimization"]);
  
  swarm.start();
  return swarm;
}

export function createWorkflowSwarm(): SwarmManager {
  const swarm = new SwarmManager({ maxAgents: 8, loadBalancing: "round-robin" });
  
  swarm.spawnAgent("Coordinator", "Workflow Coordinator", ["workflow", "orchestration"]);
  swarm.spawnAgent("Validator", "Data Validator", ["validation", "quality"]);
  swarm.spawnAgent("Processor-1", "Task Processor", ["processing", "execution"]);
  swarm.spawnAgent("Processor-2", "Task Processor", ["processing", "execution"]);
  swarm.spawnAgent("Processor-3", "Task Processor", ["processing", "execution"]);
  swarm.spawnAgent("Aggregator", "Result Aggregator", ["aggregation", "synthesis"]);
  swarm.spawnAgent("Reporter", "Report Generator", ["reporting", "documentation"]);
  swarm.spawnAgent("Monitor", "System Monitor", ["monitoring", "alerting"]);
  
  swarm.start();
  return swarm;
}

export function createCustomerServiceSwarm(): SwarmManager {
  const swarm = new SwarmManager({ maxAgents: 6, consensusThreshold: 0.8 });
  
  swarm.spawnAgent("Greeter", "Customer Greeter", ["greeting", "routing"]);
  swarm.spawnAgent("Support-1", "Technical Support", ["technical", "troubleshooting"]);
  swarm.spawnAgent("Support-2", "Billing Support", ["billing", "payments"]);
  swarm.spawnAgent("Support-3", "General Support", ["general", "information"]);
  swarm.spawnAgent("Escalation", "Escalation Handler", ["escalation", "priority"]);
  swarm.spawnAgent("Followup", "Follow-up Agent", ["followup", "satisfaction"]);
  
  swarm.start();
  return swarm;
}

// Export singleton instances
export const analysisSwarm = createAnalysisSwarm();
export const workflowSwarm = createWorkflowSwarm();
export const customerServiceSwarm = createCustomerServiceSwarm();

export default SwarmManager;
