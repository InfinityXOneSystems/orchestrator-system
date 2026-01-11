import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json, decimal, bigint } from "drizzle-orm/mysql-core";

// ============================================================================
// CORE USER MANAGEMENT
// ============================================================================

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  avatar: text("avatar"),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "operator", "viewer"]).default("user").notNull(),
  controlMode: mysqlEnum("controlMode", ["auto", "hybrid", "manual"]).default("auto").notNull(),
  preferences: json("preferences"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============================================================================
// LEAD MANAGEMENT & CRM
// ============================================================================

export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  source: varchar("source", { length: 100 }),
  status: mysqlEnum("status", ["new", "contacted", "qualified", "proposal", "negotiation", "won", "lost"]).default("new").notNull(),
  firstName: varchar("firstName", { length: 100 }),
  lastName: varchar("lastName", { length: 100 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  company: varchar("company", { length: 200 }),
  title: varchar("title", { length: 100 }),
  industry: varchar("industry", { length: 100 }),
  leadScore: int("leadScore").default(0),
  qualificationNotes: text("qualificationNotes"),
  assignedTo: int("assignedTo").references(() => users.id),
  lastContactedAt: timestamp("lastContactedAt"),
  nextFollowUpAt: timestamp("nextFollowUpAt"),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;

export const leadActivities = mysqlTable("lead_activities", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").references(() => leads.id).notNull(),
  activityType: mysqlEnum("activityType", ["call", "email", "meeting", "note", "task", "status_change"]).notNull(),
  description: text("description"),
  outcome: varchar("outcome", { length: 200 }),
  performedBy: int("performedBy").references(() => users.id),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ============================================================================
// WORKFLOW AUTOMATION
// ============================================================================

export const workflows = mysqlTable("workflows", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  type: mysqlEnum("type", ["lead_capture", "qualification", "outreach", "scheduling", "delivery", "billing", "retention"]).notNull(),
  status: mysqlEnum("status", ["active", "paused", "draft", "archived"]).default("draft").notNull(),
  triggerType: varchar("triggerType", { length: 100 }),
  triggerConfig: json("triggerConfig"),
  steps: json("steps"),
  escalationRules: json("escalationRules"),
  createdBy: int("createdBy").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const workflowExecutions = mysqlTable("workflow_executions", {
  id: int("id").autoincrement().primaryKey(),
  workflowId: int("workflowId").references(() => workflows.id).notNull(),
  entityType: varchar("entityType", { length: 50 }),
  entityId: int("entityId"),
  status: mysqlEnum("status", ["running", "completed", "failed", "paused", "escalated"]).default("running").notNull(),
  currentStep: int("currentStep").default(0),
  stepResults: json("stepResults"),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
  errorMessage: text("errorMessage"),
});

// ============================================================================
// DOCSYNC SYSTEM
// ============================================================================

export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  externalId: varchar("externalId", { length: 200 }),
  source: mysqlEnum("source", ["drive", "gmail", "chat", "meet", "upload", "generated"]).notNull(),
  type: mysqlEnum("type", ["contract", "sop", "proposal", "brief", "runbook", "transcript", "email", "other"]).notNull(),
  title: varchar("title", { length: 500 }).notNull(),
  content: text("content"),
  contentHash: varchar("contentHash", { length: 64 }),
  mimeType: varchar("mimeType", { length: 100 }),
  fileUrl: text("fileUrl"),
  fileKey: varchar("fileKey", { length: 500 }),
  fileSize: int("fileSize"),
  classification: varchar("classification", { length: 100 }),
  tags: json("tags"),
  metadata: json("metadata"),
  ownerId: int("ownerId").references(() => users.id),
  parentId: int("parentId"),
  version: int("version").default(1),
  syncStatus: mysqlEnum("syncStatus", ["synced", "pending", "error", "conflict"]).default("pending").notNull(),
  lastSyncedAt: timestamp("lastSyncedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const documentChunks = mysqlTable("document_chunks", {
  id: int("id").autoincrement().primaryKey(),
  documentId: int("documentId").references(() => documents.id).notNull(),
  chunkIndex: int("chunkIndex").notNull(),
  content: text("content").notNull(),
  embedding: json("embedding"),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const documentVersions = mysqlTable("document_versions", {
  id: int("id").autoincrement().primaryKey(),
  documentId: int("documentId").references(() => documents.id).notNull(),
  version: int("version").notNull(),
  content: text("content"),
  changeDescription: text("changeDescription"),
  changedBy: int("changedBy").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const syncQueue = mysqlTable("sync_queue", {
  id: int("id").autoincrement().primaryKey(),
  documentId: int("documentId").references(() => documents.id),
  operation: mysqlEnum("operation", ["create", "update", "delete", "sync"]).notNull(),
  source: varchar("source", { length: 50 }).notNull(),
  destination: varchar("destination", { length: 50 }).notNull(),
  status: mysqlEnum("status", ["pending", "processing", "completed", "failed"]).default("pending").notNull(),
  retryCount: int("retryCount").default(0),
  errorMessage: text("errorMessage"),
  payload: json("payload"),
  scheduledAt: timestamp("scheduledAt").defaultNow().notNull(),
  processedAt: timestamp("processedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ============================================================================
// TAXONOMY & VAULT SYSTEM
// ============================================================================

export const taxonomyCategories = mysqlTable("taxonomy_categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description"),
  parentId: int("parentId"),
  industry: varchar("industry", { length: 100 }),
  schema: json("schema"),
  retentionDays: int("retentionDays"),
  lifecyclePolicy: json("lifecyclePolicy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const vaultItems = mysqlTable("vault_items", {
  id: int("id").autoincrement().primaryKey(),
  categoryId: int("categoryId").references(() => taxonomyCategories.id),
  name: varchar("name", { length: 300 }).notNull(),
  type: mysqlEnum("type", ["knowledge", "credential", "template", "asset", "config"]).notNull(),
  content: text("content"),
  encryptedContent: text("encryptedContent"),
  tags: json("tags"),
  metadata: json("metadata"),
  accessLevel: mysqlEnum("accessLevel", ["public", "private", "restricted"]).default("private").notNull(),
  ownerId: int("ownerId").references(() => users.id),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ============================================================================
// VOICE SYSTEM (TWILIO)
// ============================================================================

export const voiceCalls = mysqlTable("voice_calls", {
  id: int("id").autoincrement().primaryKey(),
  externalCallId: varchar("externalCallId", { length: 100 }),
  direction: mysqlEnum("direction", ["inbound", "outbound"]).notNull(),
  status: mysqlEnum("status", ["initiated", "ringing", "in_progress", "completed", "failed", "no_answer", "busy", "transferred"]).default("initiated").notNull(),
  fromNumber: varchar("fromNumber", { length: 20 }),
  toNumber: varchar("toNumber", { length: 20 }),
  leadId: int("leadId").references(() => leads.id),
  duration: int("duration"),
  recordingUrl: text("recordingUrl"),
  recordingKey: varchar("recordingKey", { length: 500 }),
  transcription: text("transcription"),
  transcriptionStatus: mysqlEnum("transcriptionStatus", ["pending", "processing", "completed", "failed"]).default("pending"),
  sentiment: varchar("sentiment", { length: 50 }),
  qualificationScore: int("qualificationScore"),
  transferredTo: varchar("transferredTo", { length: 100 }),
  transferReason: text("transferReason"),
  aiHandled: boolean("aiHandled").default(true),
  metadata: json("metadata"),
  startedAt: timestamp("startedAt"),
  endedAt: timestamp("endedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const voiceScripts = mysqlTable("voice_scripts", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  type: mysqlEnum("type", ["receptionist", "cold_call", "appointment", "follow_up", "custom"]).notNull(),
  script: text("script").notNull(),
  variables: json("variables"),
  isActive: boolean("isActive").default(true),
  createdBy: int("createdBy").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ============================================================================
// EMAIL SYSTEM (SENDGRID)
// ============================================================================

export const emailMessages = mysqlTable("email_messages", {
  id: int("id").autoincrement().primaryKey(),
  externalMessageId: varchar("externalMessageId", { length: 200 }),
  direction: mysqlEnum("direction", ["inbound", "outbound"]).notNull(),
  status: mysqlEnum("status", ["draft", "queued", "sent", "delivered", "opened", "clicked", "bounced", "failed"]).default("draft").notNull(),
  fromEmail: varchar("fromEmail", { length: 320 }),
  toEmail: varchar("toEmail", { length: 320 }),
  ccEmails: json("ccEmails"),
  subject: varchar("subject", { length: 500 }),
  bodyHtml: text("bodyHtml"),
  bodyText: text("bodyText"),
  leadId: int("leadId").references(() => leads.id),
  sequenceId: int("sequenceId"),
  sequenceStep: int("sequenceStep"),
  classification: varchar("classification", { length: 100 }),
  priority: mysqlEnum("priority", ["low", "normal", "high", "urgent"]).default("normal"),
  aiDraftResponse: text("aiDraftResponse"),
  humanOverride: boolean("humanOverride").default(false),
  openCount: int("openCount").default(0),
  clickCount: int("clickCount").default(0),
  metadata: json("metadata"),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const emailSequences = mysqlTable("email_sequences", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  type: mysqlEnum("type", ["follow_up", "onboarding", "nurture", "reminder", "custom"]).notNull(),
  steps: json("steps"),
  isActive: boolean("isActive").default(true),
  createdBy: int("createdBy").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ============================================================================
// AI GARAGE SALE SYSTEM
// ============================================================================

export const garageSaleItems = mysqlTable("garage_sale_items", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  description: text("description"),
  aiEnhancedDescription: text("aiEnhancedDescription"),
  category: varchar("category", { length: 100 }),
  condition: mysqlEnum("condition", ["new", "like_new", "good", "fair", "poor"]).default("good"),
  price: decimal("price", { precision: 10, scale: 2 }),
  originalPrice: decimal("originalPrice", { precision: 10, scale: 2 }),
  currency: varchar("currency", { length: 3 }).default("USD"),
  status: mysqlEnum("status", ["draft", "active", "pending", "sold", "archived"]).default("draft").notNull(),
  images: json("images"),
  aiEditedImages: json("aiEditedImages"),
  location: varchar("location", { length: 200 }),
  shippingAvailable: boolean("shippingAvailable").default(false),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const marketplacePostings = mysqlTable("marketplace_postings", {
  id: int("id").autoincrement().primaryKey(),
  itemId: int("itemId").references(() => garageSaleItems.id).notNull(),
  platform: varchar("platform", { length: 100 }).notNull(),
  externalListingId: varchar("externalListingId", { length: 200 }),
  listingUrl: text("listingUrl"),
  status: mysqlEnum("status", ["pending", "posted", "active", "expired", "removed", "sold", "error"]).default("pending").notNull(),
  views: int("views").default(0),
  inquiries: int("inquiries").default(0),
  errorMessage: text("errorMessage"),
  postedAt: timestamp("postedAt"),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const marketplacePlatforms = mysqlTable("marketplace_platforms", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  baseUrl: text("baseUrl"),
  loginUrl: text("loginUrl"),
  postingConfig: json("postingConfig"),
  crawlerConfig: json("crawlerConfig"),
  isActive: boolean("isActive").default(true),
  requiresAuth: boolean("requiresAuth").default(true),
  priority: int("priority").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const garageSaleInquiries = mysqlTable("garage_sale_inquiries", {
  id: int("id").autoincrement().primaryKey(),
  itemId: int("itemId").references(() => garageSaleItems.id).notNull(),
  postingId: int("postingId").references(() => marketplacePostings.id),
  platform: varchar("platform", { length: 100 }),
  buyerName: varchar("buyerName", { length: 200 }),
  buyerContact: varchar("buyerContact", { length: 320 }),
  message: text("message"),
  aiResponse: text("aiResponse"),
  status: mysqlEnum("status", ["new", "responded", "negotiating", "accepted", "declined", "completed"]).default("new").notNull(),
  respondedAt: timestamp("respondedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ============================================================================
// REAL ESTATE INTELLIGENCE
// ============================================================================

export const properties = mysqlTable("properties", {
  id: int("id").autoincrement().primaryKey(),
  externalId: varchar("externalId", { length: 200 }),
  source: varchar("source", { length: 100 }),
  address: text("address"),
  city: varchar("city", { length: 100 }),
  state: varchar("state", { length: 50 }),
  zipCode: varchar("zipCode", { length: 20 }),
  country: varchar("country", { length: 50 }).default("USA"),
  propertyType: mysqlEnum("propertyType", ["single_family", "multi_family", "condo", "townhouse", "land", "commercial", "other"]),
  status: mysqlEnum("status", ["active", "pending", "sold", "off_market", "foreclosure", "pre_foreclosure", "auction"]).default("active"),
  isDistressed: boolean("isDistressed").default(false),
  listPrice: decimal("listPrice", { precision: 12, scale: 2 }),
  estimatedValue: decimal("estimatedValue", { precision: 12, scale: 2 }),
  lastSalePrice: decimal("lastSalePrice", { precision: 12, scale: 2 }),
  lastSaleDate: timestamp("lastSaleDate"),
  bedrooms: int("bedrooms"),
  bathrooms: decimal("bathrooms", { precision: 3, scale: 1 }),
  squareFeet: int("squareFeet"),
  lotSize: decimal("lotSize", { precision: 10, scale: 2 }),
  yearBuilt: int("yearBuilt"),
  investmentScore: int("investmentScore"),
  marketTrend: mysqlEnum("marketTrend", ["rising", "stable", "declining"]),
  daysOnMarket: int("daysOnMarket"),
  pricePerSqFt: decimal("pricePerSqFt", { precision: 10, scale: 2 }),
  estimatedRent: decimal("estimatedRent", { precision: 10, scale: 2 }),
  capRate: decimal("capRate", { precision: 5, scale: 2 }),
  cashOnCash: decimal("cashOnCash", { precision: 5, scale: 2 }),
  images: json("images"),
  features: json("features"),
  metadata: json("metadata"),
  analyzedAt: timestamp("analyzedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const propertyAlerts = mysqlTable("property_alerts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id).notNull(),
  name: varchar("name", { length: 200 }),
  criteria: json("criteria"),
  isActive: boolean("isActive").default(true),
  lastTriggeredAt: timestamp("lastTriggeredAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const marketAnalysis = mysqlTable("market_analysis", {
  id: int("id").autoincrement().primaryKey(),
  region: varchar("region", { length: 200 }).notNull(),
  regionType: mysqlEnum("regionType", ["city", "county", "state", "zip", "neighborhood"]).notNull(),
  medianPrice: decimal("medianPrice", { precision: 12, scale: 2 }),
  medianRent: decimal("medianRent", { precision: 10, scale: 2 }),
  priceChange30d: decimal("priceChange30d", { precision: 5, scale: 2 }),
  priceChange90d: decimal("priceChange90d", { precision: 5, scale: 2 }),
  priceChangeYoY: decimal("priceChangeYoY", { precision: 5, scale: 2 }),
  inventoryCount: int("inventoryCount"),
  daysOnMarketAvg: int("daysOnMarketAvg"),
  demandScore: int("demandScore"),
  supplyScore: int("supplyScore"),
  investmentRating: mysqlEnum("investmentRating", ["A", "B", "C", "D", "F"]),
  metadata: json("metadata"),
  analyzedAt: timestamp("analyzedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ============================================================================
// LOAN INTELLIGENCE SYSTEM
// ============================================================================

export const loanApplications = mysqlTable("loan_applications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  leadId: int("leadId").references(() => leads.id),
  type: mysqlEnum("type", ["business", "personal", "mortgage", "auto", "equipment", "sba", "line_of_credit"]).notNull(),
  status: mysqlEnum("status", ["draft", "submitted", "under_review", "approved", "denied", "funded", "withdrawn"]).default("draft").notNull(),
  requestedAmount: decimal("requestedAmount", { precision: 12, scale: 2 }),
  approvedAmount: decimal("approvedAmount", { precision: 12, scale: 2 }),
  term: int("term"),
  termUnit: mysqlEnum("termUnit", ["months", "years"]).default("months"),
  purpose: text("purpose"),
  creditScore: int("creditScore"),
  annualRevenue: decimal("annualRevenue", { precision: 14, scale: 2 }),
  annualIncome: decimal("annualIncome", { precision: 12, scale: 2 }),
  employmentStatus: varchar("employmentStatus", { length: 50 }),
  businessYears: int("businessYears"),
  qualificationScore: int("qualificationScore"),
  qualificationNotes: text("qualificationNotes"),
  documents: json("documents"),
  metadata: json("metadata"),
  submittedAt: timestamp("submittedAt"),
  decidedAt: timestamp("decidedAt"),
  fundedAt: timestamp("fundedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const lenders = mysqlTable("lenders", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  type: mysqlEnum("type", ["bank", "credit_union", "online", "private", "sba"]).notNull(),
  loanTypes: json("loanTypes"),
  minAmount: decimal("minAmount", { precision: 12, scale: 2 }),
  maxAmount: decimal("maxAmount", { precision: 12, scale: 2 }),
  minCreditScore: int("minCreditScore"),
  minRevenue: decimal("minRevenue", { precision: 14, scale: 2 }),
  minBusinessYears: int("minBusinessYears"),
  aprMin: decimal("aprMin", { precision: 5, scale: 2 }),
  aprMax: decimal("aprMax", { precision: 5, scale: 2 }),
  termMin: int("termMin"),
  termMax: int("termMax"),
  fundingSpeed: varchar("fundingSpeed", { length: 50 }),
  requirements: json("requirements"),
  isActive: boolean("isActive").default(true),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const loanOffers = mysqlTable("loan_offers", {
  id: int("id").autoincrement().primaryKey(),
  applicationId: int("applicationId").references(() => loanApplications.id).notNull(),
  lenderId: int("lenderId").references(() => lenders.id).notNull(),
  status: mysqlEnum("status", ["pending", "offered", "accepted", "declined", "expired"]).default("pending").notNull(),
  offeredAmount: decimal("offeredAmount", { precision: 12, scale: 2 }),
  apr: decimal("apr", { precision: 5, scale: 2 }),
  term: int("term"),
  monthlyPayment: decimal("monthlyPayment", { precision: 10, scale: 2 }),
  totalCost: decimal("totalCost", { precision: 12, scale: 2 }),
  fees: json("fees"),
  conditions: json("conditions"),
  expiresAt: timestamp("expiresAt"),
  offeredAt: timestamp("offeredAt"),
  respondedAt: timestamp("respondedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ============================================================================
// SYSTEM MONITORING & STATUS
// ============================================================================

export const systemStatus = mysqlTable("system_status", {
  id: int("id").autoincrement().primaryKey(),
  service: varchar("service", { length: 100 }).notNull(),
  component: varchar("component", { length: 100 }),
  status: mysqlEnum("status", ["healthy", "degraded", "down", "unknown"]).default("unknown").notNull(),
  statusMessage: text("statusMessage"),
  lastCheckAt: timestamp("lastCheckAt"),
  responseTimeMs: int("responseTimeMs"),
  errorCount: int("errorCount").default(0),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const systemLogs = mysqlTable("system_logs", {
  id: bigint("id", { mode: "number" }).autoincrement().primaryKey(),
  level: mysqlEnum("level", ["debug", "info", "warn", "error", "fatal"]).notNull(),
  service: varchar("service", { length: 100 }),
  message: text("message").notNull(),
  context: json("context"),
  traceId: varchar("traceId", { length: 64 }),
  userId: int("userId").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const auditLogs = mysqlTable("audit_logs", {
  id: bigint("id", { mode: "number" }).autoincrement().primaryKey(),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 100 }),
  entityId: int("entityId"),
  userId: int("userId").references(() => users.id),
  previousValue: json("previousValue"),
  newValue: json("newValue"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: text("userAgent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ============================================================================
// BILLING & INVOICING
// ============================================================================

export const invoices = mysqlTable("invoices", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  leadId: int("leadId").references(() => leads.id),
  invoiceNumber: varchar("invoiceNumber", { length: 50 }).notNull().unique(),
  status: mysqlEnum("status", ["draft", "sent", "viewed", "paid", "overdue", "cancelled", "refunded"]).default("draft").notNull(),
  subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0"),
  discount: decimal("discount", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 12, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD"),
  lineItems: json("lineItems"),
  notes: text("notes"),
  dueDate: timestamp("dueDate"),
  paidAt: timestamp("paidAt"),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// ============================================================================
// MULTI-DOMAIN CONFIGURATION
// ============================================================================

export const domains = mysqlTable("domains", {
  id: int("id").autoincrement().primaryKey(),
  domain: varchar("domain", { length: 255 }).notNull().unique(),
  type: mysqlEnum("type", ["corporate", "saas", "intelligence", "custom"]).notNull(),
  isActive: boolean("isActive").default(true),
  ssoEnabled: boolean("ssoEnabled").default(true),
  brandingConfig: json("brandingConfig"),
  features: json("features"),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
