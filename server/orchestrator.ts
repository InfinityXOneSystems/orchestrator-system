/**
 * Infinity X AI - Orchestrator Client
 * 
 * Connects to the Infinity XOS Orchestrator for:
 * - GitHub operations
 * - Google Workspace operations
 * - Google Cloud operations
 * - GPT/LLM operations
 * - Autonomous command execution
 * 
 * Based on DEVELOPER_HANDOFF.md endpoints
 */

import { SYSTEM_CONFIG } from "../shared/systemConfig";

const ORCH_URL = process.env.INFINITY_ORCH_URL || SYSTEM_CONFIG.orchestrator.primary;
const ORCH_SECONDARY = process.env.INFINITY_REGION_SECONDARY || SYSTEM_CONFIG.orchestrator.secondary;

interface OrchestratorResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

interface GPTMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface MCPCommand {
  agent_id: string;
  prompt: string;
  github_action?: string;
  github_args?: Record<string, unknown>;
  workspace_action?: string;
  workspace_args?: Record<string, unknown>;
}

class OrchestratorClient {
  private primaryUrl: string;
  private secondaryUrl: string;
  private timeout: number;

  constructor() {
    this.primaryUrl = ORCH_URL;
    this.secondaryUrl = ORCH_SECONDARY;
    this.timeout = 30000;
  }

  private async request<T>(
    endpoint: string,
    method: "GET" | "POST" = "GET",
    body?: unknown
  ): Promise<OrchestratorResponse<T>> {
    const urls = [this.primaryUrl, this.secondaryUrl];
    
    for (const baseUrl of urls) {
      try {
        const response = await fetch(`${baseUrl}${endpoint}`, {
          method,
          headers: {
            "Content-Type": "application/json",
          },
          body: body ? JSON.stringify(body) : undefined,
          signal: AbortSignal.timeout(this.timeout),
        });

        if (response.ok) {
          const data = await response.json();
          return {
            success: true,
            data: data as T,
            timestamp: new Date().toISOString(),
          };
        }
      } catch (error) {
        console.warn(`Orchestrator request failed for ${baseUrl}:`, error);
        continue;
      }
    }

    return {
      success: false,
      error: "All orchestrator endpoints failed",
      timestamp: new Date().toISOString(),
    };
  }

  // ============ Health & Status ============

  async health(): Promise<OrchestratorResponse<{ status: string }>> {
    return this.request("/health");
  }

  async ready(): Promise<OrchestratorResponse<{ ready: boolean }>> {
    return this.request("/ready");
  }

  async rehydrate(): Promise<OrchestratorResponse<{ state: unknown }>> {
    return this.request("/rehydrate", "POST");
  }

  // ============ LLM Interface ============

  async gptChat(messages: GPTMessage[], model = "gpt-4"): Promise<OrchestratorResponse<{
    choices: Array<{ message: GPTMessage }>;
    usage: { prompt_tokens: number; completion_tokens: number };
  }>> {
    return this.request("/gpt/chat", "POST", { messages, model });
  }

  async mcpCommand(command: MCPCommand): Promise<OrchestratorResponse<{
    gpt_message: string;
    github_result?: unknown;
    workspace_result?: unknown;
  }>> {
    return this.request("/mcp/gpt_command", "POST", command);
  }

  // ============ Autonomy Cycle ============

  async echoTick(): Promise<OrchestratorResponse<{ cycle: number; actions: string[] }>> {
    return this.request("/echo/tick", "POST");
  }

  async echoBootstrap(): Promise<OrchestratorResponse<{ initialized: boolean }>> {
    return this.request("/echo/bootstrap", "POST");
  }

  async telemetry(event: {
    type: string;
    data: unknown;
    agent_id?: string;
  }): Promise<OrchestratorResponse<{ logged: boolean }>> {
    return this.request("/telemetry", "POST", event);
  }

  // ============ GitHub Connector ============

  async githubListRepos(): Promise<OrchestratorResponse<Array<{
    name: string;
    full_name: string;
    description: string;
    url: string;
  }>>> {
    return this.request("/connect/github/repos");
  }

  async githubCommit(repo: string, files: Array<{
    path: string;
    content: string;
  }>, message: string): Promise<OrchestratorResponse<{ sha: string }>> {
    return this.request("/connect/github/commit", "POST", { repo, files, message });
  }

  async githubCreateBranch(repo: string, branch: string, from = "main"): Promise<OrchestratorResponse<{ ref: string }>> {
    return this.request("/connect/github/branch", "POST", { repo, branch, from });
  }

  async githubCreatePR(repo: string, title: string, head: string, base = "main"): Promise<OrchestratorResponse<{ number: number; url: string }>> {
    return this.request("/connect/github/pr", "POST", { repo, title, head, base });
  }

  async githubTriggerWorkflow(repo: string, workflow: string, inputs?: Record<string, string>): Promise<OrchestratorResponse<{ run_id: number }>> {
    return this.request("/connect/github/actions/run", "POST", { repo, workflow, inputs });
  }

  // ============ Google Workspace Connector ============

  async gworkspaceDrive(action: "list" | "get" | "create" | "update" | "delete", params: Record<string, unknown>): Promise<OrchestratorResponse<unknown>> {
    return this.request("/connect/gworkspace/drive", "POST", { action, ...params });
  }

  async gworkspaceSheets(spreadsheetId: string, action: "read" | "write" | "append", range: string, values?: unknown[][]): Promise<OrchestratorResponse<unknown>> {
    return this.request("/connect/gworkspace/sheets", "POST", { spreadsheetId, action, range, values });
  }

  async gworkspaceGmail(action: "send" | "read" | "list", params: Record<string, unknown>): Promise<OrchestratorResponse<unknown>> {
    return this.request("/connect/gworkspace/gmail", "POST", { action, ...params });
  }

  async gworkspaceCalendar(action: "list" | "create" | "update" | "delete", params: Record<string, unknown>): Promise<OrchestratorResponse<unknown>> {
    return this.request("/connect/gworkspace/calendar", "POST", { action, ...params });
  }

  // ============ Google Cloud Connector ============

  async gcloudListProjects(): Promise<OrchestratorResponse<Array<{ projectId: string; name: string }>>> {
    return this.request("/connect/gcloud/projects");
  }

  async gcloudListResources(projectId: string, resourceType: string): Promise<OrchestratorResponse<unknown[]>> {
    return this.request("/connect/gcloud/resources", "POST", { projectId, resourceType });
  }

  async gcloudDeploy(projectId: string, service: string, image: string): Promise<OrchestratorResponse<{ url: string }>> {
    return this.request("/connect/gcloud/deploy", "POST", { projectId, service, image });
  }

  async gcloudLogs(projectId: string, filter?: string, limit = 100): Promise<OrchestratorResponse<unknown[]>> {
    return this.request("/connect/gcloud/logs", "POST", { projectId, filter, limit });
  }

  // ============ Sync Operations ============

  async syncAll(): Promise<OrchestratorResponse<{
    github: boolean;
    workspace: boolean;
    cloud: boolean;
    firestore: boolean;
  }>> {
    // Execute full system sync
    const results = {
      github: false,
      workspace: false,
      cloud: false,
      firestore: false,
    };

    // Sync GitHub
    const githubResult = await this.githubListRepos();
    results.github = githubResult.success;

    // Rehydrate state (includes Firestore)
    const rehydrateResult = await this.rehydrate();
    results.firestore = rehydrateResult.success;

    // Log telemetry
    await this.telemetry({
      type: "sync_all",
      data: results,
      agent_id: "infinity-x-ai-manus",
    });

    return {
      success: Object.values(results).some(v => v),
      data: results,
      timestamp: new Date().toISOString(),
    };
  }

  // ============ Autonomous Execution ============

  async executeAutonomousCommand(intent: string, context?: Record<string, unknown>): Promise<OrchestratorResponse<{
    gpt_message: string;
    github_result?: unknown;
    workspace_result?: unknown;
  }>> {
    return this.mcpCommand({
      agent_id: "infinity-x-ai-manus",
      prompt: intent,
      github_action: context?.github_action as string,
      github_args: context?.github_args as Record<string, unknown>,
      workspace_action: context?.workspace_action as string,
      workspace_args: context?.workspace_args as Record<string, unknown>,
    });
  }
}

// Export singleton instance
export const orchestrator = new OrchestratorClient();
export default orchestrator;
