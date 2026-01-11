/**
 * Infinity X AI - Engine Tests
 * 
 * Tests for the core system engines:
 * - Swarm AI Framework
 * - AI Team Manager
 * - Workflow Orchestrator
 * - Real Estate Intelligence
 * - Loan Intelligence
 * - DocSync Engine
 * - Multi-Domain SSO
 */

import { describe, expect, it, beforeEach } from "vitest";
import { SwarmManager, createAnalysisSwarm } from "./swarmAI";
import { AITeamManager } from "./aiTeam";
import { WorkflowEngine, LEAD_TO_CUSTOMER_WORKFLOW, GARAGE_SALE_WORKFLOW } from "./workflowOrchestrator";
import { RealEstateIntelligence, calculateROI } from "./realEstateEngine";
import { getCreditScoreRange } from "./loanEngine";
import { LoanIntelligence, calculateDTI, calculateMonthlyPayment, calculateMaxLoanAmount } from "./loanEngine";
import { DocSyncEngine } from "./docSyncEngine";
import { MultiDomainSSOManager, INFINITY_DOMAINS } from "./multiDomainSSO";

// ============ Swarm AI Tests ============

describe("SwarmManager", () => {
  let swarm: SwarmManager;

  beforeEach(() => {
    swarm = new SwarmManager({ maxAgents: 5 });
  });

  it("should spawn agents correctly", () => {
    const agent = swarm.spawnAgent("Test Agent", "Analyst", ["analysis", "data"]);
    
    expect(agent).toBeDefined();
    expect(agent.name).toBe("Test Agent");
    expect(agent.role).toBe("Analyst");
    expect(agent.status).toBe("idle");
    expect(agent.capabilities).toContain("analysis");
  });

  it("should respect max agent limit", () => {
    for (let i = 0; i < 5; i++) {
      swarm.spawnAgent(`Agent ${i}`, "Worker", ["work"]);
    }
    
    expect(() => swarm.spawnAgent("Extra Agent", "Worker", ["work"])).toThrow();
  });

  it("should get all agents", () => {
    swarm.spawnAgent("Agent 1", "Role 1", ["cap1"]);
    swarm.spawnAgent("Agent 2", "Role 2", ["cap2"]);
    
    const agents = swarm.getAllAgents();
    expect(agents.length).toBe(2);
  });

  it("should terminate agents", () => {
    const agent = swarm.spawnAgent("Test Agent", "Role", ["cap"]);
    expect(swarm.getAllAgents().length).toBe(1);
    
    const result = swarm.terminateAgent(agent.id);
    expect(result).toBe(true);
    expect(swarm.getAllAgents().length).toBe(0);
  });

  it("should get swarm status", () => {
    swarm.spawnAgent("Agent 1", "Role", ["cap"]);
    swarm.spawnAgent("Agent 2", "Role", ["cap"]);
    swarm.start();
    
    const status = swarm.getStatus();
    expect(status.totalAgents).toBe(2);
    expect(status.isRunning).toBe(true);
  });
});

describe("createAnalysisSwarm", () => {
  it("should create a pre-configured analysis swarm", () => {
    const swarm = createAnalysisSwarm();
    const agents = swarm.getAllAgents();
    
    expect(agents.length).toBe(5);
    expect(swarm.getStatus().isRunning).toBe(true);
  });
});

// ============ AI Team Tests ============

describe("AITeamManager", () => {
  let team: AITeamManager;

  beforeEach(() => {
    team = new AITeamManager();
  });

  it("should initialize with all team members", () => {
    const agents = team.getAllAgents();
    expect(agents.length).toBeGreaterThan(10); // Primary + backups
  });

  it("should get agent by role", () => {
    const salesManager = team.getAgentByRole("sales_manager");
    expect(salesManager).toBeDefined();
    expect(salesManager?.role).toBe("sales_manager");
  });

  it("should get agents by department", () => {
    const salesAgents = team.getAgentsByDepartment("sales");
    expect(salesAgents.length).toBeGreaterThan(0);
    expect(salesAgents.every(a => a.department === "sales")).toBe(true);
  });

  it("should set agent mode", () => {
    const agent = team.getAgentByRole("ceo_assistant");
    expect(agent).toBeDefined();
    
    if (agent) {
      const result = team.setAgentMode(agent.id, "manual");
      expect(result).toBe(true);
      expect(team.getAgent(agent.id)?.mode).toBe("manual");
    }
  });

  it("should get team status", () => {
    const status = team.getTeamStatus();
    expect(status.totalAgents).toBeGreaterThan(0);
    expect(status.activeAgents).toBeGreaterThan(0);
  });
});

// ============ Workflow Orchestrator Tests ============

describe("WorkflowEngine", () => {
  let engine: WorkflowEngine;

  beforeEach(() => {
    engine = new WorkflowEngine();
  });

  it("should have pre-registered workflows", () => {
    const workflows = engine.getAllWorkflows();
    expect(workflows.length).toBeGreaterThanOrEqual(3);
  });

  it("should get workflow by id", () => {
    const workflow = engine.getWorkflow("lead-to-customer");
    expect(workflow).toBeDefined();
    expect(workflow?.name).toBe("Lead to Customer Conversion");
  });

  it("should start workflow instance", async () => {
    const instance = await engine.startWorkflow("lead-to-customer", { leadName: "Test Lead" });
    
    expect(instance).toBeDefined();
    expect(instance.workflowId).toBe("lead-to-customer");
    expect(instance.status).toBe("running");
    expect(instance.data.leadName).toBe("Test Lead");
  });

  it("should get workflow stats", async () => {
    await engine.startWorkflow("lead-to-customer", {});
    await engine.startWorkflow("billing-cycle", {});
    
    const stats = engine.getWorkflowStats();
    expect(stats.totalInstances).toBe(2);
  });

  it("should pause and resume workflow", async () => {
    const instance = await engine.startWorkflow("lead-to-customer", {});
    
    engine.pauseWorkflow(instance.id);
    expect(engine.getInstance(instance.id)?.status).toBe("paused");
    
    engine.resumeWorkflow(instance.id);
    expect(engine.getInstance(instance.id)?.status).toBe("running");
  });
});

describe("Workflow Definitions", () => {
  it("should have valid lead-to-customer workflow", () => {
    expect(LEAD_TO_CUSTOMER_WORKFLOW.states.length).toBeGreaterThan(10);
    expect(LEAD_TO_CUSTOMER_WORKFLOW.transitions.length).toBeGreaterThan(10);
    expect(LEAD_TO_CUSTOMER_WORKFLOW.triggers.length).toBeGreaterThan(0);
  });

  it("should have valid garage-sale workflow", () => {
    expect(GARAGE_SALE_WORKFLOW.states.length).toBeGreaterThan(10);
    expect(GARAGE_SALE_WORKFLOW.states.some(s => s.id === "analyze")).toBe(true);
    expect(GARAGE_SALE_WORKFLOW.states.some(s => s.id === "post")).toBe(true);
  });
});

// ============ Real Estate Intelligence Tests ============

describe("RealEstateIntelligence", () => {
  let rei: RealEstateIntelligence;

  beforeEach(() => {
    rei = new RealEstateIntelligence();
  });

  it("should add property", async () => {
    const property = await rei.addProperty({
      address: "123 Test St",
      city: "Test City",
      state: "TX",
      zipCode: "12345",
      propertyType: "residential",
      listPrice: 350000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1800,
      yearBuilt: 2010,
      features: ["pool", "garage"],
      images: [],
      status: "active",
    });

    expect(property).toBeDefined();
    expect(property.id).toBeDefined();
    expect(property.listPrice).toBe(350000);
  });

  it("should get portfolio summary", async () => {
    await rei.addProperty({
      address: "123 Test St",
      city: "Test City",
      state: "TX",
      zipCode: "12345",
      propertyType: "residential",
      listPrice: 350000,
      features: [],
      images: [],
      status: "active",
    });

    const summary = rei.getPortfolioSummary();
    expect(summary.totalProperties).toBe(1);
    expect(summary.totalValue).toBe(350000);
  });
});

describe("calculateROI", () => {
  it("should calculate ROI correctly", () => {
    const property = {
      id: "test",
      address: "123 Test St",
      city: "Test City",
      state: "TX",
      zipCode: "12345",
      propertyType: "residential" as const,
      listPrice: 300000,
      features: [],
      images: [],
      status: "active" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const roi = calculateROI(property, {
      downPaymentPercent: 20,
      interestRate: 7,
      monthlyRent: 2500,
    });

    expect(roi.purchasePrice).toBe(300000);
    expect(roi.totalInvestment).toBeGreaterThan(60000);
    expect(roi.monthlyExpenses).toBeGreaterThan(0);
    expect(roi.capRate).toBeGreaterThan(0);
  });
});

describe("getCreditScoreRange", () => {
  it("should return correct credit score ranges", () => {
    expect(getCreditScoreRange(820)).toBe("excellent");
    expect(getCreditScoreRange(750)).toBe("very_good");
    expect(getCreditScoreRange(700)).toBe("good");
    expect(getCreditScoreRange(600)).toBe("fair");
    expect(getCreditScoreRange(500)).toBe("poor");
  });
});

// ============ Loan Intelligence Tests ============

describe("LoanIntelligence", () => {
  let li: LoanIntelligence;

  beforeEach(() => {
    li = new LoanIntelligence();
  });

  it("should add applicant", async () => {
    const applicant = await li.addApplicant({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      employment: {
        status: "employed",
        employer: "Test Corp",
        monthlyIncome: 8000,
      },
      income: {
        primaryIncome: 8000,
        totalMonthlyIncome: 8000,
        totalAnnualIncome: 96000,
      },
      assets: [],
      liabilities: [],
    });

    expect(applicant).toBeDefined();
    expect(applicant.firstName).toBe("John");
  });

  it("should get available products", () => {
    const products = li.getAvailableProducts();
    expect(products.length).toBeGreaterThan(0);
  });

  it("should get stats", () => {
    const stats = li.getStats();
    expect(stats.totalApplicants).toBe(0);
  });
});

describe("Loan Calculations", () => {
  it("should calculate DTI correctly", () => {
    const applicant = {
      id: "test",
      firstName: "Test",
      lastName: "User",
      email: "test@example.com",
      employment: { status: "employed" as const, monthlyIncome: 10000 },
      income: { primaryIncome: 10000, totalMonthlyIncome: 10000, totalAnnualIncome: 120000 },
      assets: [],
      liabilities: [{ type: "auto_loan" as const, creditor: "Bank", balance: 20000, monthlyPayment: 400 }],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const dti = calculateDTI(applicant, 2000);
    expect(dti.front).toBe(20); // 2000/10000 = 20%
    expect(dti.back).toBe(24); // (400+2000)/10000 = 24%
  });

  it("should calculate monthly payment correctly", () => {
    const payment = calculateMonthlyPayment(300000, 7, 360);
    expect(payment).toBeGreaterThan(1900);
    expect(payment).toBeLessThan(2100);
  });

  it("should calculate max loan amount correctly", () => {
    const maxLoan = calculateMaxLoanAmount(10000, 43, 500, 7, 360);
    expect(maxLoan).toBeGreaterThan(500000);
    expect(maxLoan).toBeLessThan(700000);
  });
});

// ============ DocSync Engine Tests ============

describe("DocSyncEngine", () => {
  let docSync: DocSyncEngine;

  beforeEach(() => {
    docSync = new DocSyncEngine({ aiProcessing: false });
  });

  it("should add document", async () => {
    const doc = await docSync.addDocument(
      "test.md",
      "# Test Document\n\nThis is a test.",
      "text/markdown",
      "local",
      { category: "test", tags: ["test"] }
    );

    expect(doc).toBeDefined();
    expect(doc.name).toBe("test.md");
    expect(doc.status).toBe("synced");
  });

  it("should search documents", async () => {
    await docSync.addDocument("test1.md", "Content 1", "text/markdown", "local", { tags: ["important"] });
    await docSync.addDocument("test2.md", "Content 2", "text/markdown", "local", { tags: ["draft"] });

    const results = docSync.searchDocuments("important");
    expect(results.length).toBe(1);
  });

  it("should get documents by category", async () => {
    await docSync.addDocument("contract1.md", "Contract 1", "text/markdown", "local", { category: "contracts" });
    await docSync.addDocument("proposal1.md", "Proposal 1", "text/markdown", "local", { category: "proposals" });

    const contracts = docSync.getDocumentsByCategory("contracts");
    expect(contracts.length).toBe(1);
  });

  it("should get stats", async () => {
    await docSync.addDocument("test.md", "Content", "text/markdown", "local");

    const stats = docSync.getStats();
    expect(stats.totalDocuments).toBe(1);
  });

  it("should update config", () => {
    docSync.updateConfig({ syncInterval: 30 });
    expect(docSync.getConfig().syncInterval).toBe(30);
  });
});

// ============ Multi-Domain SSO Tests ============

describe("MultiDomainSSOManager", () => {
  let sso: MultiDomainSSOManager;

  beforeEach(() => {
    sso = new MultiDomainSSOManager();
  });

  it("should have pre-configured domains", () => {
    const domains = sso.getAllDomains();
    expect(domains.length).toBe(3);
  });

  it("should get domain by hostname", () => {
    const domain = sso.getDomainByHostname("infinityxonesystems.com");
    expect(domain).toBeDefined();
    expect(domain?.displayName).toBe("Infinity X One Systems");
  });

  it("should get primary domain", () => {
    const primary = sso.getPrimaryDomain();
    expect(primary).toBeDefined();
    expect(primary?.isPrimary).toBe(true);
  });

  it("should create session", () => {
    const session = sso.createSession(
      "user-123",
      "user@example.com",
      "Test User",
      "admin"
    );

    expect(session).toBeDefined();
    expect(session.userId).toBe("user-123");
    expect(session.token).toBeDefined();
    expect(session.domains.length).toBe(3);
  });

  it("should get session by token", () => {
    const session = sso.createSession("user-123", "user@example.com", "Test User", "admin");
    const retrieved = sso.getSessionByToken(session.token);
    
    expect(retrieved).toBeDefined();
    expect(retrieved?.userId).toBe("user-123");
  });

  it("should validate session", () => {
    const session = sso.createSession("user-123", "user@example.com", "Test User", "admin");
    const validation = sso.validateSession(session.token, "infinityxonesystems.com");
    
    expect(validation.valid).toBe(true);
    expect(validation.session).toBeDefined();
    expect(validation.domain).toBeDefined();
  });

  it("should invalidate session", () => {
    const session = sso.createSession("user-123", "user@example.com", "Test User", "admin");
    const result = sso.invalidateSession(session.id);
    
    expect(result).toBe(true);
    expect(sso.getSession(session.id)).toBeUndefined();
  });

  it("should exchange token between domains", () => {
    const session = sso.createSession("user-123", "user@example.com", "Test User", "admin");
    
    const exchange = sso.exchangeToken({
      sourceToken: session.token,
      sourceDomain: "infinityxonesystems.com",
      targetDomain: "infinityxai.com",
    });

    expect(exchange.success).toBe(true);
    expect(exchange.token).toBeDefined();
  });

  it("should get stats", () => {
    sso.createSession("user-1", "user1@example.com", "User 1", "admin");
    sso.createSession("user-2", "user2@example.com", "User 2", "user");
    
    const stats = sso.getStats();
    expect(stats.totalDomains).toBe(3);
    expect(stats.activeSessions).toBe(2);
    expect(stats.uniqueUsers).toBe(2);
  });

  it("should cleanup expired sessions", () => {
    const session = sso.createSession("user-123", "user@example.com", "Test User", "admin");
    // Manually expire the session
    const retrieved = sso.getSession(session.id);
    if (retrieved) {
      retrieved.expiresAt = new Date(Date.now() - 1000);
    }
    
    const cleaned = sso.cleanupExpiredSessions();
    expect(cleaned).toBe(1);
  });
});

describe("INFINITY_DOMAINS", () => {
  it("should have valid domain configurations", () => {
    expect(INFINITY_DOMAINS.length).toBe(3);
    
    for (const domain of INFINITY_DOMAINS) {
      expect(domain.hostname).toBeDefined();
      expect(domain.displayName).toBeDefined();
      expect(domain.ssoConfig.enabled).toBe(true);
      expect(domain.branding.primaryColor).toBeDefined();
    }
  });

  it("should have exactly one primary domain", () => {
    const primaryDomains = INFINITY_DOMAINS.filter(d => d.isPrimary);
    expect(primaryDomains.length).toBe(1);
  });
});
