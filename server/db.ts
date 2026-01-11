import { eq, desc, and, sql, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, leads, documents, voiceCalls, emailMessages, 
  garageSaleItems, marketplacePostings, properties, loanApplications,
  workflows, workflowExecutions, systemStatus, systemLogs
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// User functions
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Lead Management
export async function getLeads(status?: string, limit = 50, offset = 0) {
  const db = await getDb();
  if (!db) return [];
  
  const query = status 
    ? db.select().from(leads).where(eq(leads.status, status as any)).orderBy(desc(leads.createdAt)).limit(limit).offset(offset)
    : db.select().from(leads).orderBy(desc(leads.createdAt)).limit(limit).offset(offset);
  
  return query;
}

export async function createLead(data: { name: string; email?: string; phone?: string; company?: string; source?: string; notes?: string; assignedTo?: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Split name into first and last
  const nameParts = data.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ') || null;
  
  const result = await db.insert(leads).values({
    firstName,
    lastName,
    email: data.email,
    phone: data.phone,
    company: data.company,
    source: data.source || "manual",
    qualificationNotes: data.notes,
    assignedTo: data.assignedTo,
    status: "new",
    leadScore: 0,
  });
  
  return { id: result[0].insertId, success: true };
}

export async function updateLead(id: number, data: { status?: string; score?: number; notes?: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: Record<string, unknown> = {};
  if (data.status) updateData.status = data.status;
  if (data.score !== undefined) updateData.leadScore = data.score;
  if (data.notes) updateData.qualificationNotes = data.notes;
  
  await db.update(leads).set(updateData).where(eq(leads.id, id));
  return { success: true };
}

export async function getLeadStats() {
  const db = await getDb();
  if (!db) return { total: 0, new: 0, qualified: 0, converted: 0 };
  
  const result = await db.select({
    status: leads.status,
    count: sql<number>`count(*)`,
  }).from(leads).groupBy(leads.status);
  
  const stats: Record<string, number> = { total: 0, new: 0, qualified: 0, won: 0, contacted: 0, lost: 0 };
  result.forEach(r => {
    stats[r.status] = Number(r.count);
    stats.total += Number(r.count);
  });
  
  return stats;
}

// Document Management
export async function getDocuments(category?: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const query = category
    ? db.select().from(documents).where(eq(documents.classification, category)).orderBy(desc(documents.createdAt)).limit(limit)
    : db.select().from(documents).orderBy(desc(documents.createdAt)).limit(limit);
  
  return query;
}

export async function createDocument(data: { title: string; category: string; content?: string; sourceType?: string; sourceId?: string; createdBy: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(documents).values({
    title: data.title,
    classification: data.category,
    content: data.content,
    source: (data.sourceType as any) || "upload",
    externalId: data.sourceId,
    ownerId: data.createdBy,
    type: "other",
    syncStatus: "pending",
  });
  
  return { id: result[0].insertId, success: true };
}

export async function syncDocument(documentId: number, targetSystem: string) {
  // Placeholder for actual sync logic with Drive/Firestore/GitHub
  return { success: true, syncedTo: targetSystem, documentId };
}

// Voice Call Management
export async function getVoiceCalls(direction?: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const query = direction
    ? db.select().from(voiceCalls).where(eq(voiceCalls.direction, direction as any)).orderBy(desc(voiceCalls.createdAt)).limit(limit)
    : db.select().from(voiceCalls).orderBy(desc(voiceCalls.createdAt)).limit(limit);
  
  return query;
}

export async function logVoiceCall(data: { direction: string; phoneNumber: string; duration?: number; transcript?: string; sentiment?: string; leadId?: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(voiceCalls).values({
    direction: data.direction as any,
    fromNumber: data.direction === "inbound" ? data.phoneNumber : undefined,
    toNumber: data.direction === "outbound" ? data.phoneNumber : undefined,
    duration: data.duration || 0,
    transcription: data.transcript,
    sentiment: data.sentiment || "neutral",
    leadId: data.leadId,
    status: "completed",
  });
  
  return { id: result[0].insertId, success: true };
}

export async function getVoiceStats() {
  const db = await getDb();
  if (!db) return { total: 0, inbound: 0, outbound: 0, avgDuration: 0 };
  
  const result = await db.select({
    direction: voiceCalls.direction,
    count: sql<number>`count(*)`,
    avgDuration: sql<number>`avg(duration)`,
  }).from(voiceCalls).groupBy(voiceCalls.direction);
  
  const stats = { total: 0, inbound: 0, outbound: 0, avgDuration: 0 };
  let totalDuration = 0;
  result.forEach(r => {
    if (r.direction === "inbound") stats.inbound = Number(r.count);
    if (r.direction === "outbound") stats.outbound = Number(r.count);
    stats.total += Number(r.count);
    totalDuration += Number(r.avgDuration) * Number(r.count);
  });
  stats.avgDuration = stats.total > 0 ? Math.round(totalDuration / stats.total) : 0;
  
  return stats;
}

// Email Management
export async function getEmails(direction?: string, status?: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  let conditions = [];
  if (direction) conditions.push(eq(emailMessages.direction, direction as any));
  if (status) conditions.push(eq(emailMessages.status, status as any));
  
  const query = conditions.length > 0
    ? db.select().from(emailMessages).where(and(...conditions)).orderBy(desc(emailMessages.createdAt)).limit(limit)
    : db.select().from(emailMessages).orderBy(desc(emailMessages.createdAt)).limit(limit);
  
  return query;
}

export async function sendEmail(data: { to: string; subject: string; body: string; templateId?: number; leadId?: number; sentBy: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(emailMessages).values({
    direction: "outbound",
    fromEmail: "noreply@infinityxai.com",
    toEmail: data.to,
    subject: data.subject,
    bodyText: data.body,
    sequenceId: data.templateId,
    leadId: data.leadId,
    status: "queued",
  });
  
  // In production, this would trigger actual email sending via SendGrid
  return { id: result[0].insertId, success: true };
}

export async function getEmailSequences() {
  // Placeholder - would return configured email sequences
  return [
    { id: 1, name: "Welcome Sequence", steps: 5, active: true },
    { id: 2, name: "Follow-up Sequence", steps: 3, active: true },
    { id: 3, name: "Re-engagement", steps: 4, active: false },
  ];
}

export async function getEmailStats() {
  const db = await getDb();
  if (!db) return { total: 0, sent: 0, delivered: 0, opened: 0, clicked: 0 };
  
  const result = await db.select({
    status: emailMessages.status,
    count: sql<number>`count(*)`,
  }).from(emailMessages).groupBy(emailMessages.status);
  
  const stats: Record<string, number> = { total: 0, sent: 0, delivered: 0, opened: 0, clicked: 0, pending: 0, bounced: 0 };
  result.forEach(r => {
    stats[r.status] = Number(r.count);
    stats.total += Number(r.count);
  });
  
  return stats;
}

// Garage Sale System
export async function getGarageSaleListings(userId: number, status?: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  let conditions = [eq(garageSaleItems.userId, userId)];
  if (status) conditions.push(eq(garageSaleItems.status, status as any));
  
  return db.select().from(garageSaleItems).where(and(...conditions)).orderBy(desc(garageSaleItems.createdAt)).limit(limit);
}

export async function createGarageSaleListing(data: { title: string; description?: string; price: number; category?: string; images?: string[]; condition?: string; userId: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(garageSaleItems).values({
    userId: data.userId,
    title: data.title,
    description: data.description,
    price: data.price.toString(),
    category: data.category,
    images: data.images || [],
    condition: (data.condition as any) || "good",
    status: "draft",
  });
  
  return { id: result[0].insertId, success: true };
}

export async function postToMarketplaces(listingId: number, marketplaces: string[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Create posting records for each marketplace
  const postings = marketplaces.map(mp => ({
    itemId: listingId,
    platform: mp,
    status: "pending" as const,
  }));
  
  await db.insert(marketplacePostings).values(postings);
  
  // In production, this would trigger Playwright automation to post to each site
  return { success: true, marketplaces, listingId };
}

export async function getGarageSaleStats(userId: number) {
  const db = await getDb();
  if (!db) return { total: 0, active: 0, sold: 0, revenue: 0 };
  
  const result = await db.select({
    status: garageSaleItems.status,
    count: sql<number>`count(*)`,
    revenue: sql<number>`sum(case when status = 'sold' then price else 0 end)`,
  }).from(garageSaleItems).where(eq(garageSaleItems.userId, userId)).groupBy(garageSaleItems.status);
  
  const stats = { total: 0, active: 0, sold: 0, draft: 0, pending: 0, archived: 0, revenue: 0 };
  result.forEach(r => {
    const key = r.status as keyof typeof stats;
    if (key in stats && typeof stats[key] === 'number') {
      (stats as any)[key] = Number(r.count);
    }
    stats.total += Number(r.count);
    if (r.status === "sold") stats.revenue = Number(r.revenue);
  });
  
  return stats;
}

// Real Estate Intelligence
export async function getProperties(filters?: { type?: string; minPrice?: number; maxPrice?: number; limit?: number }) {
  const db = await getDb();
  if (!db) return [];
  
  let conditions = [];
  if (filters?.type) conditions.push(eq(properties.propertyType, filters.type as any));
  if (filters?.minPrice) conditions.push(gte(properties.listPrice, filters.minPrice.toString()));
  if (filters?.maxPrice) conditions.push(lte(properties.listPrice, filters.maxPrice.toString()));
  
  const query = conditions.length > 0
    ? db.select().from(properties).where(and(...conditions)).orderBy(desc(properties.createdAt)).limit(filters?.limit || 50)
    : db.select().from(properties).orderBy(desc(properties.createdAt)).limit(filters?.limit || 50);
  
  return query;
}

export async function analyzeProperty(propertyId: number) {
  // Placeholder for AI property analysis
  return {
    propertyId,
    investmentScore: Math.floor(Math.random() * 30) + 70,
    marketTrend: "up",
    estimatedAppreciation: 5.2,
    rentalYield: 6.8,
    riskLevel: "low",
    recommendation: "Strong investment opportunity",
  };
}

export async function getMarketTrends(region?: string) {
  // Placeholder for market trend data
  return [
    { region: region || "Austin Metro", change: 8.5, trend: "up", volume: 1234 },
    { region: "Dallas-Fort Worth", change: 5.2, trend: "up", volume: 2156 },
    { region: "Houston Metro", change: 3.8, trend: "up", volume: 1876 },
    { region: "San Antonio", change: -1.2, trend: "down", volume: 892 },
  ];
}

export async function generatePropertyReport(propertyId: number, reportType: string) {
  // Placeholder for AI report generation
  return {
    propertyId,
    reportType,
    generatedAt: new Date(),
    url: `/reports/property-${propertyId}-${reportType}.pdf`,
    status: "generated",
  };
}

// Loan Intelligence
export async function getLoanApplications(filters?: { type?: string; status?: string; limit?: number }) {
  const db = await getDb();
  if (!db) return [];
  
  let conditions = [];
  if (filters?.type) conditions.push(eq(loanApplications.type, filters.type as any));
  if (filters?.status) conditions.push(eq(loanApplications.status, filters.status as any));
  
  const query = conditions.length > 0
    ? db.select().from(loanApplications).where(and(...conditions)).orderBy(desc(loanApplications.createdAt)).limit(filters?.limit || 50)
    : db.select().from(loanApplications).orderBy(desc(loanApplications.createdAt)).limit(filters?.limit || 50);
  
  return query;
}

export async function createLoanApplication(data: { type: string; amount: number; term: number; purpose?: string; applicantName: string; applicantEmail?: string; createdBy: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(loanApplications).values({
    type: data.type as any,
    requestedAmount: data.amount.toString(),
    term: data.term,
    purpose: data.purpose,
    userId: data.createdBy,
    status: "draft",
    qualificationScore: 0,
  });
  
  return { id: result[0].insertId, success: true };
}

export async function analyzeLoanApplication(applicationId: number) {
  // Placeholder for AI loan analysis
  return {
    applicationId,
    score: Math.floor(Math.random() * 30) + 70,
    riskLevel: "low",
    recommendedRate: 6.5,
    maxApprovalAmount: 500000,
    requiredDocuments: ["Tax Returns", "Bank Statements", "Business Plan"],
    recommendation: "Pre-approval recommended",
  };
}

export async function getLoanRateComparison(params: { loanType: string; amount: number; term: number }) {
  // Placeholder for rate comparison data
  return [
    { lender: "Bank of America", rate: 6.5, apr: 6.75, monthlyPayment: Math.round(params.amount / params.term * 1.05) },
    { lender: "Chase", rate: 6.75, apr: 7.0, monthlyPayment: Math.round(params.amount / params.term * 1.06) },
    { lender: "Wells Fargo", rate: 6.25, apr: 6.5, monthlyPayment: Math.round(params.amount / params.term * 1.04) },
    { lender: "US Bank", rate: 6.8, apr: 7.1, monthlyPayment: Math.round(params.amount / params.term * 1.065) },
  ];
}

// Workflow Management
export async function getWorkflows() {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(workflows).orderBy(desc(workflows.createdAt));
}

export async function createWorkflow(data: { name: string; description?: string; trigger: string; steps: any[]; createdBy: number }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(workflows).values({
    name: data.name,
    description: data.description,
    type: "lead_capture", // Default type
    triggerType: data.trigger,
    steps: data.steps,
    createdBy: data.createdBy,
    status: "active",
  });
  
  return { id: result[0].insertId, success: true };
}

export async function executeWorkflow(workflowId: number, input?: Record<string, unknown>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(workflowExecutions).values({
    workflowId,
    status: "running",
    startedAt: new Date(),
  });
  
  // In production, this would trigger actual workflow execution
  return { executionId: result[0].insertId, status: "started" };
}

export async function getWorkflowExecutions(workflowId?: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const query = workflowId
    ? db.select().from(workflowExecutions).where(eq(workflowExecutions.workflowId, workflowId)).orderBy(desc(workflowExecutions.startedAt)).limit(limit)
    : db.select().from(workflowExecutions).orderBy(desc(workflowExecutions.startedAt)).limit(limit);
  
  return query;
}

// System Status
export async function getServiceStatus() {
  // Placeholder for actual service health checks
  return [
    { name: "Cloud Run", status: "healthy", latency: 45, uptime: 99.99 },
    { name: "Firestore", status: "healthy", latency: 12, uptime: 99.99 },
    { name: "Pub/Sub", status: "healthy", latency: 8, uptime: 99.99 },
    { name: "Cloud Tasks", status: "healthy", latency: 15, uptime: 99.98 },
    { name: "Vertex AI", status: "healthy", latency: 250, uptime: 99.95 },
    { name: "Dialogflow CX", status: "healthy", latency: 180, uptime: 99.97 },
    { name: "SendGrid", status: "healthy", latency: 95, uptime: 99.99 },
    { name: "Twilio", status: "healthy", latency: 120, uptime: 99.98 },
  ];
}

export async function getSystemMetrics() {
  return {
    cpu: 45,
    memory: 62,
    requests: 12450,
    errors: 12,
    latency: 85,
    activeUsers: 234,
  };
}

export async function getSystemAlerts(severity?: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const query = severity
    ? db.select().from(systemLogs).where(eq(systemLogs.level, severity as any)).orderBy(desc(systemLogs.createdAt)).limit(limit)
    : db.select().from(systemLogs).orderBy(desc(systemLogs.createdAt)).limit(limit);
  
  return query;
}

// Analytics
export async function getAnalyticsOverview(period: string) {
  // Placeholder for analytics data
  const multiplier = period === "7d" ? 0.25 : period === "30d" ? 1 : period === "90d" ? 3 : 12;
  return {
    revenue: Math.round(124500 * multiplier),
    leads: Math.round(1247 * multiplier),
    conversionRate: 24.5,
    avgDealSize: 4850,
    period,
  };
}

export async function getChannelPerformance() {
  return [
    { channel: "Website", leads: 456, conversion: 28, revenue: 45000 },
    { channel: "Email", leads: 312, conversion: 22, revenue: 32000 },
    { channel: "Voice", leads: 234, conversion: 35, revenue: 28000 },
    { channel: "Referral", leads: 156, conversion: 42, revenue: 19500 },
    { channel: "Social", leads: 89, conversion: 15, revenue: 8000 },
  ];
}

export async function getModuleMetrics() {
  return [
    { name: "Lead Management", tasks: 1247, success: 98.5, time: "2.3s" },
    { name: "AI Voice", tasks: 892, success: 95.2, time: "4.5m" },
    { name: "AI Email", tasks: 2156, success: 99.1, time: "1.2s" },
    { name: "DocSync", tasks: 567, success: 97.8, time: "3.4s" },
    { name: "Garage Sale", tasks: 234, success: 94.5, time: "8.2s" },
    { name: "Real Estate Intel", tasks: 456, success: 96.3, time: "5.1s" },
    { name: "Loan Intel", tasks: 189, success: 98.2, time: "4.8s" },
  ];
}

// Taxonomy & Vault
export async function getTaxonomyCategories() {
  return [
    { id: 1, name: "Real Estate", documents: 456, schemas: 3, active: true },
    { id: 2, name: "Financial Services", documents: 389, schemas: 4, active: true },
    { id: 3, name: "Healthcare", documents: 234, schemas: 2, active: false },
    { id: 4, name: "Technology", documents: 567, schemas: 3, active: true },
    { id: 5, name: "Legal", documents: 312, schemas: 2, active: true },
    { id: 6, name: "Marketing", documents: 445, schemas: 2, active: true },
  ];
}

export async function getTaxonomyTags() {
  return [
    { id: 1, name: "proposal", count: 156 },
    { id: 2, name: "contract", count: 234 },
    { id: 3, name: "sop", count: 89 },
    { id: 4, name: "report", count: 312 },
    { id: 5, name: "template", count: 178 },
  ];
}

export async function getDocumentSchemas() {
  return [
    { id: 1, name: "proposal_v2", industry: "Sales", fields: 12, active: true },
    { id: 2, name: "contract_v1", industry: "Legal", fields: 18, active: true },
    { id: 3, name: "sop_v1", industry: "Operations", fields: 8, active: true },
    { id: 4, name: "report_v2", industry: "Research", fields: 15, active: true },
  ];
}

export async function createDocumentSchema(data: { name: string; industry: string; fields: any[]; createdBy: number }) {
  // Placeholder for schema creation
  return { id: Date.now(), name: data.name, success: true };
}

// AI Agents (placeholder implementation)
export async function getAIAgents() {
  // Return placeholder AI agents data
  return [
    { id: 1, name: "Lead Qualifier", role: "Scores and qualifies incoming leads", status: "active", tasks: 156, assistant: "Lead Qualifier Assistant" },
    { id: 2, name: "Outreach Specialist", role: "Manages multi-channel communication", status: "active", tasks: 89, assistant: "Outreach Assistant" },
    { id: 3, name: "Document Analyst", role: "Generates and analyzes documents", status: "active", tasks: 45, assistant: "Document Assistant" },
    { id: 4, name: "Billing Manager", role: "Handles invoicing and payments", status: "standby", tasks: 23, assistant: "Billing Assistant" },
    { id: 5, name: "Retention Specialist", role: "Monitors client satisfaction", status: "active", tasks: 67, assistant: "Retention Assistant" },
    { id: 6, name: "System Orchestrator", role: "Coordinates all AI agents", status: "active", tasks: 234, assistant: "Orchestrator Assistant" },
  ];
}

export async function getAgentStatus(agentId: number) {
  const agents = await getAIAgents();
  return agents.find(a => a.id === agentId) || null;
}

export async function updateAgentConfig(agentId: number, config: Record<string, unknown>) {
  // Placeholder - would update agent configuration in production
  return { success: true, agentId, config };
}
