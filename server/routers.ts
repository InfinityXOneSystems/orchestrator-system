import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Lead Management
  leads: router({
    list: protectedProcedure
      .input(z.object({
        status: z.enum(["new", "contacted", "qualified", "converted", "lost"]).optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional())
      .query(async ({ input }) => {
        return db.getLeads(input?.status, input?.limit ?? 50, input?.offset ?? 0);
      }),
    
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        company: z.string().optional(),
        source: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createLead({ ...input, assignedTo: ctx.user.id });
      }),
    
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["new", "contacted", "qualified", "converted", "lost"]).optional(),
        score: z.number().min(0).max(100).optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.updateLead(input.id, input);
      }),
    
    getStats: protectedProcedure.query(async () => {
      return db.getLeadStats();
    }),
  }),

  // Document Sync
  documents: router({
    list: protectedProcedure
      .input(z.object({
        category: z.string().optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getDocuments(input?.category, input?.limit ?? 50);
      }),
    
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        category: z.string(),
        content: z.string().optional(),
        sourceType: z.enum(["drive", "gmail", "chat", "meet", "upload"]).optional(),
        sourceId: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createDocument({ ...input, createdBy: ctx.user.id });
      }),
    
    sync: protectedProcedure
      .input(z.object({
        documentId: z.number(),
        targetSystem: z.enum(["drive", "firestore", "github"]),
      }))
      .mutation(async ({ input }) => {
        return db.syncDocument(input.documentId, input.targetSystem);
      }),
  }),

  // AI Voice System
  voice: router({
    getCalls: protectedProcedure
      .input(z.object({
        direction: z.enum(["inbound", "outbound"]).optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getVoiceCalls(input?.direction, input?.limit ?? 50);
      }),
    
    logCall: protectedProcedure
      .input(z.object({
        direction: z.enum(["inbound", "outbound"]),
        phoneNumber: z.string(),
        duration: z.number().optional(),
        transcript: z.string().optional(),
        sentiment: z.enum(["positive", "neutral", "negative"]).optional(),
        leadId: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.logVoiceCall(input);
      }),
    
    getStats: protectedProcedure.query(async () => {
      return db.getVoiceStats();
    }),
  }),

  // AI Email System
  email: router({
    getEmails: protectedProcedure
      .input(z.object({
        direction: z.enum(["inbound", "outbound"]).optional(),
        status: z.enum(["pending", "sent", "delivered", "opened", "clicked", "bounced"]).optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getEmails(input?.direction, input?.status, input?.limit ?? 50);
      }),
    
    send: protectedProcedure
      .input(z.object({
        to: z.string().email(),
        subject: z.string(),
        body: z.string(),
        templateId: z.number().optional(),
        leadId: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.sendEmail({ ...input, sentBy: ctx.user.id });
      }),
    
    getSequences: protectedProcedure.query(async () => {
      return db.getEmailSequences();
    }),
    
    getStats: protectedProcedure.query(async () => {
      return db.getEmailStats();
    }),
  }),

  // Garage Sale System
  garageSale: router({
    getListings: protectedProcedure
      .input(z.object({
        status: z.enum(["draft", "active", "sold", "expired"]).optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input, ctx }) => {
        return db.getGarageSaleListings(ctx.user.id, input?.status, input?.limit ?? 50);
      }),
    
    createListing: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        price: z.number().min(0),
        category: z.string().optional(),
        images: z.array(z.string()).optional(),
        condition: z.enum(["new", "like_new", "good", "fair", "poor"]).optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createGarageSaleListing({ ...input, userId: ctx.user.id });
      }),
    
    postToMarketplaces: protectedProcedure
      .input(z.object({
        listingId: z.number(),
        marketplaces: z.array(z.string()),
      }))
      .mutation(async ({ input }) => {
        return db.postToMarketplaces(input.listingId, input.marketplaces);
      }),
    
    getStats: protectedProcedure.query(async ({ ctx }) => {
      return db.getGarageSaleStats(ctx.user.id);
    }),
  }),

  // Real Estate Intelligence
  realEstate: router({
    getProperties: protectedProcedure
      .input(z.object({
        type: z.enum(["single_family", "condo", "townhouse", "multi_family", "land"]).optional(),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getProperties(input);
      }),
    
    analyzeProperty: protectedProcedure
      .input(z.object({
        propertyId: z.number(),
      }))
      .mutation(async ({ input }) => {
        return db.analyzeProperty(input.propertyId);
      }),
    
    getMarketTrends: protectedProcedure
      .input(z.object({
        region: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getMarketTrends(input?.region);
      }),
    
    generateReport: protectedProcedure
      .input(z.object({
        propertyId: z.number(),
        reportType: z.enum(["investment", "market", "comparative"]),
      }))
      .mutation(async ({ input }) => {
        return db.generatePropertyReport(input.propertyId, input.reportType);
      }),
  }),

  // Loan Intelligence
  loans: router({
    getApplications: protectedProcedure
      .input(z.object({
        type: z.enum(["business", "personal", "sba"]).optional(),
        status: z.enum(["draft", "submitted", "in_review", "pre_approved", "approved", "denied"]).optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getLoanApplications(input);
      }),
    
    createApplication: protectedProcedure
      .input(z.object({
        type: z.enum(["business", "personal", "sba"]),
        amount: z.number().min(1000),
        term: z.number().min(6).max(360),
        purpose: z.string().optional(),
        applicantName: z.string(),
        applicantEmail: z.string().email().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createLoanApplication({ ...input, createdBy: ctx.user.id });
      }),
    
    analyzeApplication: protectedProcedure
      .input(z.object({
        applicationId: z.number(),
      }))
      .mutation(async ({ input }) => {
        return db.analyzeLoanApplication(input.applicationId);
      }),
    
    getRateComparison: protectedProcedure
      .input(z.object({
        loanType: z.enum(["business", "personal", "sba"]),
        amount: z.number(),
        term: z.number(),
      }))
      .query(async ({ input }) => {
        return db.getLoanRateComparison(input);
      }),
  }),

  // AI Workflows
  workflows: router({
    list: protectedProcedure.query(async () => {
      return db.getWorkflows();
    }),
    
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        trigger: z.enum(["manual", "schedule", "event", "webhook"]),
        steps: z.array(z.object({
          type: z.string(),
          config: z.record(z.string(), z.unknown()),
        })),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createWorkflow({ ...input, createdBy: ctx.user.id });
      }),
    
    execute: protectedProcedure
      .input(z.object({
        workflowId: z.number(),
        input: z.record(z.string(), z.unknown()).optional(),
      }))
      .mutation(async ({ input }) => {
        return db.executeWorkflow(input.workflowId, input.input);
      }),
    
    getExecutions: protectedProcedure
      .input(z.object({
        workflowId: z.number().optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getWorkflowExecutions(input?.workflowId, input?.limit ?? 50);
      }),
  }),

  // System Status
  status: router({
    getServices: protectedProcedure.query(async () => {
      return db.getServiceStatus();
    }),
    
    getMetrics: protectedProcedure.query(async () => {
      return db.getSystemMetrics();
    }),
    
    getAlerts: protectedProcedure
      .input(z.object({
        severity: z.enum(["info", "warning", "error", "critical"]).optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional())
      .query(async ({ input }) => {
        return db.getSystemAlerts(input?.severity, input?.limit ?? 50);
      }),
  }),

  // Analytics
  analytics: router({
    getOverview: protectedProcedure
      .input(z.object({
        period: z.enum(["7d", "30d", "90d", "1y"]).default("30d"),
      }).optional())
      .query(async ({ input }) => {
        return db.getAnalyticsOverview(input?.period ?? "30d");
      }),
    
    getChannelPerformance: protectedProcedure.query(async () => {
      return db.getChannelPerformance();
    }),
    
    getModuleMetrics: protectedProcedure.query(async () => {
      return db.getModuleMetrics();
    }),
  }),

  // Taxonomy & Vault
  taxonomy: router({
    getCategories: protectedProcedure.query(async () => {
      return db.getTaxonomyCategories();
    }),
    
    getTags: protectedProcedure.query(async () => {
      return db.getTaxonomyTags();
    }),
    
    getSchemas: protectedProcedure.query(async () => {
      return db.getDocumentSchemas();
    }),
    
    createSchema: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        industry: z.string(),
        fields: z.array(z.object({
          name: z.string(),
          type: z.string(),
          required: z.boolean().optional(),
        })),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createDocumentSchema({ ...input, createdBy: ctx.user.id });
      }),
  }),

  // AI Agents
  agents: router({
    list: protectedProcedure.query(async () => {
      return db.getAIAgents();
    }),
    
    getStatus: protectedProcedure
      .input(z.object({
        agentId: z.number(),
      }))
      .query(async ({ input }) => {
        return db.getAgentStatus(input.agentId);
      }),
    
    updateConfig: protectedProcedure
      .input(z.object({
        agentId: z.number(),
        config: z.record(z.string(), z.unknown()),
      }))
      .mutation(async ({ input }) => {
        return db.updateAgentConfig(input.agentId, input.config);
      }),
  }),
});

export type AppRouter = typeof appRouter;
