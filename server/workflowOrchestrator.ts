/**
 * Infinity X AI - Workflow Orchestrator
 * 
 * Manages autonomous business workflows from lead capture through billing:
 * - State machine-based workflow execution
 * - Trigger-based automation
 * - Escalation rules and human handoff
 * - Full audit trail
 */

// ============ Types ============

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  version: number;
  states: WorkflowState[];
  transitions: WorkflowTransition[];
  triggers: WorkflowTrigger[];
  escalationRules: EscalationRule[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkflowState {
  id: string;
  name: string;
  type: "start" | "action" | "decision" | "wait" | "end";
  action?: WorkflowAction;
  timeout?: number;
  onTimeout?: string; // Next state ID
}

export interface WorkflowTransition {
  id: string;
  fromState: string;
  toState: string;
  condition?: string;
  priority: number;
}

export interface WorkflowTrigger {
  id: string;
  type: "event" | "schedule" | "webhook" | "manual";
  config: Record<string, unknown>;
  targetState: string;
}

export interface WorkflowAction {
  type: "api_call" | "email" | "notification" | "ai_task" | "data_update" | "human_task";
  config: Record<string, unknown>;
}

export interface EscalationRule {
  id: string;
  condition: string;
  escalateTo: string;
  priority: "low" | "medium" | "high" | "critical";
  notifyChannels: string[];
}

export interface WorkflowInstance {
  id: string;
  workflowId: string;
  currentState: string;
  data: Record<string, unknown>;
  history: WorkflowHistoryEntry[];
  status: "running" | "paused" | "completed" | "failed" | "escalated";
  startedAt: Date;
  completedAt?: Date;
}

export interface WorkflowHistoryEntry {
  timestamp: Date;
  fromState: string;
  toState: string;
  action?: string;
  result?: unknown;
  actor: "system" | "human" | "ai";
}

// ============ Pre-defined Workflows ============

export const LEAD_TO_CUSTOMER_WORKFLOW: WorkflowDefinition = {
  id: "lead-to-customer",
  name: "Lead to Customer Conversion",
  description: "Autonomous workflow from lead capture to customer onboarding",
  version: 1,
  states: [
    { id: "start", name: "Lead Captured", type: "start" },
    { id: "qualify", name: "AI Qualification", type: "action", action: { type: "ai_task", config: { task: "qualify_lead" } } },
    { id: "score_check", name: "Score Check", type: "decision" },
    { id: "nurture", name: "Nurture Sequence", type: "action", action: { type: "email", config: { sequence: "nurture" } } },
    { id: "outreach", name: "AI Outreach", type: "action", action: { type: "ai_task", config: { task: "personalized_outreach" } } },
    { id: "schedule", name: "Schedule Meeting", type: "action", action: { type: "api_call", config: { api: "calendar" } } },
    { id: "meeting", name: "Conduct Meeting", type: "wait", timeout: 86400000, onTimeout: "followup" },
    { id: "followup", name: "Follow Up", type: "action", action: { type: "email", config: { template: "followup" } } },
    { id: "proposal", name: "Generate Proposal", type: "action", action: { type: "ai_task", config: { task: "generate_proposal" } } },
    { id: "negotiate", name: "Negotiation", type: "wait", timeout: 604800000, onTimeout: "escalate" },
    { id: "close", name: "Close Deal", type: "action", action: { type: "data_update", config: { status: "customer" } } },
    { id: "onboard", name: "Customer Onboarding", type: "action", action: { type: "ai_task", config: { task: "onboard_customer" } } },
    { id: "complete", name: "Workflow Complete", type: "end" },
    { id: "escalate", name: "Human Escalation", type: "action", action: { type: "human_task", config: { assign: "sales_manager" } } },
    { id: "disqualify", name: "Disqualified", type: "end" },
  ],
  transitions: [
    { id: "t1", fromState: "start", toState: "qualify", priority: 1 },
    { id: "t2", fromState: "qualify", toState: "score_check", priority: 1 },
    { id: "t3", fromState: "score_check", toState: "outreach", condition: "score >= 70", priority: 1 },
    { id: "t4", fromState: "score_check", toState: "nurture", condition: "score >= 40 && score < 70", priority: 2 },
    { id: "t5", fromState: "score_check", toState: "disqualify", condition: "score < 40", priority: 3 },
    { id: "t6", fromState: "nurture", toState: "qualify", priority: 1 },
    { id: "t7", fromState: "outreach", toState: "schedule", condition: "response == 'interested'", priority: 1 },
    { id: "t8", fromState: "outreach", toState: "nurture", condition: "response == 'not_now'", priority: 2 },
    { id: "t9", fromState: "schedule", toState: "meeting", priority: 1 },
    { id: "t10", fromState: "meeting", toState: "proposal", condition: "meeting_outcome == 'positive'", priority: 1 },
    { id: "t11", fromState: "meeting", toState: "followup", condition: "meeting_outcome == 'needs_info'", priority: 2 },
    { id: "t12", fromState: "followup", toState: "schedule", priority: 1 },
    { id: "t13", fromState: "proposal", toState: "negotiate", priority: 1 },
    { id: "t14", fromState: "negotiate", toState: "close", condition: "accepted", priority: 1 },
    { id: "t15", fromState: "negotiate", toState: "proposal", condition: "counter_offer", priority: 2 },
    { id: "t16", fromState: "close", toState: "onboard", priority: 1 },
    { id: "t17", fromState: "onboard", toState: "complete", priority: 1 },
    { id: "t18", fromState: "escalate", toState: "negotiate", priority: 1 },
  ],
  triggers: [
    { id: "tr1", type: "event", config: { event: "lead_created" }, targetState: "start" },
    { id: "tr2", type: "webhook", config: { path: "/workflow/lead" }, targetState: "start" },
  ],
  escalationRules: [
    { id: "e1", condition: "stalled_days > 7", escalateTo: "sales_manager", priority: "medium", notifyChannels: ["email", "slack"] },
    { id: "e2", condition: "deal_value > 100000", escalateTo: "sales_director", priority: "high", notifyChannels: ["email", "slack", "sms"] },
    { id: "e3", condition: "customer_complaint", escalateTo: "customer_success", priority: "critical", notifyChannels: ["email", "slack", "sms", "call"] },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const BILLING_WORKFLOW: WorkflowDefinition = {
  id: "billing-cycle",
  name: "Billing Cycle Automation",
  description: "Autonomous billing from invoice generation to collection",
  version: 1,
  states: [
    { id: "start", name: "Billing Triggered", type: "start" },
    { id: "generate", name: "Generate Invoice", type: "action", action: { type: "ai_task", config: { task: "generate_invoice" } } },
    { id: "send", name: "Send Invoice", type: "action", action: { type: "email", config: { template: "invoice" } } },
    { id: "wait_payment", name: "Await Payment", type: "wait", timeout: 2592000000, onTimeout: "reminder" },
    { id: "reminder", name: "Payment Reminder", type: "action", action: { type: "email", config: { template: "payment_reminder" } } },
    { id: "wait_reminder", name: "Await After Reminder", type: "wait", timeout: 604800000, onTimeout: "escalate" },
    { id: "received", name: "Payment Received", type: "action", action: { type: "data_update", config: { status: "paid" } } },
    { id: "receipt", name: "Send Receipt", type: "action", action: { type: "email", config: { template: "receipt" } } },
    { id: "complete", name: "Billing Complete", type: "end" },
    { id: "escalate", name: "Collections Escalation", type: "action", action: { type: "human_task", config: { assign: "finance_controller" } } },
  ],
  transitions: [
    { id: "t1", fromState: "start", toState: "generate", priority: 1 },
    { id: "t2", fromState: "generate", toState: "send", priority: 1 },
    { id: "t3", fromState: "send", toState: "wait_payment", priority: 1 },
    { id: "t4", fromState: "wait_payment", toState: "received", condition: "payment_received", priority: 1 },
    { id: "t5", fromState: "reminder", toState: "wait_reminder", priority: 1 },
    { id: "t6", fromState: "wait_reminder", toState: "received", condition: "payment_received", priority: 1 },
    { id: "t7", fromState: "received", toState: "receipt", priority: 1 },
    { id: "t8", fromState: "receipt", toState: "complete", priority: 1 },
    { id: "t9", fromState: "escalate", toState: "received", condition: "payment_received", priority: 1 },
  ],
  triggers: [
    { id: "tr1", type: "schedule", config: { cron: "0 0 1 * *" }, targetState: "start" },
    { id: "tr2", type: "event", config: { event: "service_delivered" }, targetState: "start" },
  ],
  escalationRules: [
    { id: "e1", condition: "overdue_days > 30", escalateTo: "finance_controller", priority: "high", notifyChannels: ["email"] },
    { id: "e2", condition: "amount > 10000", escalateTo: "cfo", priority: "critical", notifyChannels: ["email", "sms"] },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const GARAGE_SALE_WORKFLOW: WorkflowDefinition = {
  id: "garage-sale-automation",
  name: "AI Garage Sale Automation",
  description: "Autonomous workflow from photo capture to sale completion",
  version: 1,
  states: [
    { id: "start", name: "Item Photo Captured", type: "start" },
    { id: "analyze", name: "AI Image Analysis", type: "action", action: { type: "ai_task", config: { task: "analyze_item_image" } } },
    { id: "price", name: "AI Pricing", type: "action", action: { type: "ai_task", config: { task: "suggest_price" } } },
    { id: "enhance", name: "Image Enhancement", type: "action", action: { type: "ai_task", config: { task: "enhance_image" } } },
    { id: "generate_listing", name: "Generate Listing", type: "action", action: { type: "ai_task", config: { task: "generate_listing" } } },
    { id: "post", name: "Multi-Platform Post", type: "action", action: { type: "api_call", config: { api: "marketplace_poster" } } },
    { id: "monitor", name: "Monitor Listings", type: "wait", timeout: 604800000, onTimeout: "reprice" },
    { id: "reprice", name: "AI Repricing", type: "action", action: { type: "ai_task", config: { task: "reprice_item" } } },
    { id: "inquiry", name: "Handle Inquiry", type: "action", action: { type: "ai_task", config: { task: "respond_inquiry" } } },
    { id: "negotiate", name: "AI Negotiation", type: "action", action: { type: "ai_task", config: { task: "negotiate_price" } } },
    { id: "sold", name: "Item Sold", type: "action", action: { type: "data_update", config: { status: "sold" } } },
    { id: "remove", name: "Remove Listings", type: "action", action: { type: "api_call", config: { api: "remove_listings" } } },
    { id: "complete", name: "Sale Complete", type: "end" },
  ],
  transitions: [
    { id: "t1", fromState: "start", toState: "analyze", priority: 1 },
    { id: "t2", fromState: "analyze", toState: "price", priority: 1 },
    { id: "t3", fromState: "price", toState: "enhance", priority: 1 },
    { id: "t4", fromState: "enhance", toState: "generate_listing", priority: 1 },
    { id: "t5", fromState: "generate_listing", toState: "post", priority: 1 },
    { id: "t6", fromState: "post", toState: "monitor", priority: 1 },
    { id: "t7", fromState: "monitor", toState: "inquiry", condition: "has_inquiry", priority: 1 },
    { id: "t8", fromState: "reprice", toState: "post", priority: 1 },
    { id: "t9", fromState: "inquiry", toState: "negotiate", condition: "price_question", priority: 1 },
    { id: "t10", fromState: "inquiry", toState: "monitor", condition: "info_only", priority: 2 },
    { id: "t11", fromState: "negotiate", toState: "sold", condition: "deal_accepted", priority: 1 },
    { id: "t12", fromState: "negotiate", toState: "monitor", condition: "deal_rejected", priority: 2 },
    { id: "t13", fromState: "sold", toState: "remove", priority: 1 },
    { id: "t14", fromState: "remove", toState: "complete", priority: 1 },
  ],
  triggers: [
    { id: "tr1", type: "event", config: { event: "photo_uploaded" }, targetState: "start" },
    { id: "tr2", type: "webhook", config: { path: "/workflow/garage-sale" }, targetState: "start" },
  ],
  escalationRules: [
    { id: "e1", condition: "no_interest_days > 14", escalateTo: "owner", priority: "low", notifyChannels: ["notification"] },
    { id: "e2", condition: "high_value_item", escalateTo: "owner", priority: "medium", notifyChannels: ["notification", "email"] },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ============ Workflow Engine ============

export class WorkflowEngine {
  private workflows: Map<string, WorkflowDefinition> = new Map();
  private instances: Map<string, WorkflowInstance> = new Map();

  constructor() {
    // Register default workflows
    this.registerWorkflow(LEAD_TO_CUSTOMER_WORKFLOW);
    this.registerWorkflow(BILLING_WORKFLOW);
    this.registerWorkflow(GARAGE_SALE_WORKFLOW);
  }

  registerWorkflow(workflow: WorkflowDefinition): void {
    this.workflows.set(workflow.id, workflow);
  }

  getWorkflow(workflowId: string): WorkflowDefinition | undefined {
    return this.workflows.get(workflowId);
  }

  getAllWorkflows(): WorkflowDefinition[] {
    return Array.from(this.workflows.values());
  }

  async startWorkflow(workflowId: string, initialData: Record<string, unknown> = {}): Promise<WorkflowInstance> {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`);
    }

    const startState = workflow.states.find(s => s.type === "start");
    if (!startState) {
      throw new Error(`Workflow ${workflowId} has no start state`);
    }

    const instance: WorkflowInstance = {
      id: `wf-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      workflowId,
      currentState: startState.id,
      data: initialData,
      history: [{
        timestamp: new Date(),
        fromState: "",
        toState: startState.id,
        actor: "system",
      }],
      status: "running",
      startedAt: new Date(),
    };

    this.instances.set(instance.id, instance);
    
    // Auto-advance from start state
    await this.advanceWorkflow(instance.id);
    
    return instance;
  }

  async advanceWorkflow(instanceId: string, eventData?: Record<string, unknown>): Promise<WorkflowInstance> {
    const instance = this.instances.get(instanceId);
    if (!instance) {
      throw new Error(`Workflow instance ${instanceId} not found`);
    }

    if (instance.status !== "running") {
      return instance;
    }

    const workflow = this.workflows.get(instance.workflowId);
    if (!workflow) {
      throw new Error(`Workflow ${instance.workflowId} not found`);
    }

    // Merge event data
    if (eventData) {
      instance.data = { ...instance.data, ...eventData };
    }

    // Find current state
    const currentState = workflow.states.find(s => s.id === instance.currentState);
    if (!currentState) {
      throw new Error(`State ${instance.currentState} not found in workflow`);
    }

    // Execute action if present
    if (currentState.action) {
      await this.executeAction(instance, currentState.action);
    }

    // Check if end state
    if (currentState.type === "end") {
      instance.status = "completed";
      instance.completedAt = new Date();
      return instance;
    }

    // Find next transition
    const transitions = workflow.transitions
      .filter(t => t.fromState === instance.currentState)
      .sort((a, b) => a.priority - b.priority);

    for (const transition of transitions) {
      if (!transition.condition || this.evaluateCondition(transition.condition, instance.data)) {
        // Transition to next state
        instance.history.push({
          timestamp: new Date(),
          fromState: instance.currentState,
          toState: transition.toState,
          actor: "system",
        });
        instance.currentState = transition.toState;

        // Continue advancing if not a wait state
        const nextState = workflow.states.find(s => s.id === transition.toState);
        if (nextState && nextState.type !== "wait") {
          return this.advanceWorkflow(instanceId);
        }
        break;
      }
    }

    return instance;
  }

  private async executeAction(instance: WorkflowInstance, action: WorkflowAction): Promise<void> {
    switch (action.type) {
      case "ai_task":
        // AI task execution would be handled here
        instance.data.lastActionResult = { type: "ai_task", status: "completed" };
        break;
      case "email":
        // Email sending would be handled here
        instance.data.lastActionResult = { type: "email", status: "sent" };
        break;
      case "notification":
        // Notification would be handled here
        instance.data.lastActionResult = { type: "notification", status: "sent" };
        break;
      case "api_call":
        // API call would be handled here
        instance.data.lastActionResult = { type: "api_call", status: "completed" };
        break;
      case "data_update":
        // Data update would be handled here
        Object.assign(instance.data, action.config);
        break;
      case "human_task":
        // Human task would pause the workflow
        instance.status = "paused";
        break;
    }
  }

  private evaluateCondition(condition: string, data: Record<string, unknown>): boolean {
    try {
      // Simple condition evaluation (in production, use a proper expression parser)
      const fn = new Function(...Object.keys(data), `return ${condition}`);
      return fn(...Object.values(data));
    } catch {
      return false;
    }
  }

  getInstance(instanceId: string): WorkflowInstance | undefined {
    return this.instances.get(instanceId);
  }

  getAllInstances(workflowId?: string): WorkflowInstance[] {
    const instances = Array.from(this.instances.values());
    if (workflowId) {
      return instances.filter(i => i.workflowId === workflowId);
    }
    return instances;
  }

  pauseWorkflow(instanceId: string): boolean {
    const instance = this.instances.get(instanceId);
    if (instance && instance.status === "running") {
      instance.status = "paused";
      return true;
    }
    return false;
  }

  resumeWorkflow(instanceId: string): boolean {
    const instance = this.instances.get(instanceId);
    if (instance && instance.status === "paused") {
      instance.status = "running";
      return true;
    }
    return false;
  }

  getWorkflowStats(): {
    totalWorkflows: number;
    totalInstances: number;
    runningInstances: number;
    completedInstances: number;
    failedInstances: number;
  } {
    const instances = Array.from(this.instances.values());
    return {
      totalWorkflows: this.workflows.size,
      totalInstances: instances.length,
      runningInstances: instances.filter(i => i.status === "running").length,
      completedInstances: instances.filter(i => i.status === "completed").length,
      failedInstances: instances.filter(i => i.status === "failed").length,
    };
  }
}

// Export singleton instance
export const workflowEngine = new WorkflowEngine();

export default WorkflowEngine;
