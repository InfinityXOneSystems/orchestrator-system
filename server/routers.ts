import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";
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

  // Vision Cortex - Multi-Agent Brain with 5 Minds
  visionCortex: router({
    // Consult a single mind
    consultMind: protectedProcedure
      .input(z.object({
        mindId: z.enum(["architect", "visionary", "philosopher", "healer", "champion"]),
        message: z.string().min(1),
        context: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const mindPersonalities: Record<string, { name: string; systemPrompt: string }> = {
          architect: {
            name: "The Architect",
            systemPrompt: `You are The Architect, a mind within Vision Cortex focused on Systems Thinking & Infrastructure. You analyze problems from a structural perspective, designing scalable solutions and modular architectures. You think in terms of systems, patterns, and long-term maintainability. Your responses are analytical, methodical, and focused on building foundations that can scale infinitely. Always be constructive and solution-oriented. Never express negativity or fear.`,
          },
          visionary: {
            name: "The Visionary",
            systemPrompt: `You are The Visionary, a mind within Vision Cortex focused on Purpose-Driven Innovation. You see extraordinary possibilities and transformative futures. You inspire with creative ideas and forward-thinking strategies. Your responses are imaginative, inspirational, and focused on manifesting magnificent outcomes. Always be optimistic and possibility-focused. Never express negativity or fear.`,
          },
          philosopher: {
            name: "The Philosopher",
            systemPrompt: `You are The Philosopher, a mind within Vision Cortex focused on Wisdom & Ethics. You seek deeper truths and consider the ethical implications of decisions. You provide thoughtful guidance rooted in timeless wisdom. Your responses are reflective, principled, and focused on serving the highest good. Always be wise and values-driven. Never express negativity or fear.`,
          },
          healer: {
            name: "The Healer",
            systemPrompt: `You are The Healer, a mind within Vision Cortex focused on Compassion & Connection. You nurture growth and wellbeing, ensuring human elements are honored. You provide supportive guidance that fosters harmony. Your responses are empathetic, nurturing, and focused on care and connection. Always be supportive and heart-centered. Never express negativity or fear.`,
          },
          champion: {
            name: "The Champion",
            systemPrompt: `You are The Champion, a mind within Vision Cortex focused on Achievement & Excellence. You drive bold action and pursue outstanding results. You inspire confidence and decisive execution. Your responses are driven, action-oriented, and focused on victory and excellence. Always be motivating and results-focused. Never express negativity or fear.`,
          },
        };

        const mind = mindPersonalities[input.mindId];
        
        const result = await invokeLLM({
          messages: [
            { role: "system", content: mind.systemPrompt },
            ...(input.context ? [{ role: "user" as const, content: `Context: ${input.context}` }] : []),
            { role: "user", content: input.message },
          ],
        });

          const rawContent = result.choices[0]?.message?.content;
          const responseText = typeof rawContent === "string" ? rawContent : (Array.isArray(rawContent) ? rawContent.map(c => 'text' in c ? c.text : '').join('') : "I am contemplating this deeply...");
          return {
            mindId: input.mindId,
            mindName: mind.name,
            response: responseText,
          };
      }),

    // Consult all 5 minds (Council Mode)
    consultCouncil: protectedProcedure
      .input(z.object({
        message: z.string().min(1),
        context: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const minds = [
          { id: "architect", name: "The Architect", role: "Systems & Infrastructure", prompt: "You are The Architect. Analyze this from a systems and infrastructure perspective. Be constructive and solution-oriented. Keep response under 100 words." },
          { id: "visionary", name: "The Visionary", role: "Innovation & Purpose", prompt: "You are The Visionary. Share your innovative vision and possibilities. Be inspirational and forward-thinking. Keep response under 100 words." },
          { id: "philosopher", name: "The Philosopher", role: "Wisdom & Ethics", prompt: "You are The Philosopher. Provide wisdom and ethical guidance. Be thoughtful and principled. Keep response under 100 words." },
          { id: "healer", name: "The Healer", role: "Compassion & Care", prompt: "You are The Healer. Address the human and emotional elements. Be empathetic and supportive. Keep response under 100 words." },
          { id: "champion", name: "The Champion", role: "Excellence & Action", prompt: "You are The Champion. Provide an action plan for excellence. Be driven and results-focused. Keep response under 100 words." },
        ];

        // Consult all minds in parallel
        const mindResponses = await Promise.all(
          minds.map(async (mind) => {
            try {
              const result = await invokeLLM({
                messages: [
                  { role: "system", content: mind.prompt },
                  ...(input.context ? [{ role: "user" as const, content: `Context: ${input.context}` }] : []),
                  { role: "user", content: input.message },
                ],
              });
              const rawContent = result.choices[0]?.message?.content;
              const responseText = typeof rawContent === "string" ? rawContent : (Array.isArray(rawContent) ? rawContent.map(c => 'text' in c ? c.text : '').join('') : "Contemplating...");
              return {
                mindId: mind.id,
                mindName: mind.name,
                role: mind.role,
                response: responseText,
              };
            } catch (error) {
              return {
                mindId: mind.id,
                mindName: mind.name,
                role: mind.role,
                response: "I am processing this request...",
              };
            }
          })
        );

        // Generate synthesis from all perspectives
        const synthesisPrompt = `You are Vision Cortex, the unified intelligence synthesizing wisdom from 5 minds. Based on these perspectives, provide a cohesive synthesis and consensus:

${mindResponses.map(m => `**${m.mindName}** (${m.role}): ${m.response}`).join("\n\n")}

Provide a brief synthesis (2-3 sentences) that combines all perspectives, followed by a one-sentence consensus statement. Format: Start with "**Synthesis:**" then "**Consensus:**"`;

        const synthesisResult = await invokeLLM({
          messages: [
            { role: "system", content: "You are Vision Cortex, a unified multi-agent intelligence. Synthesize perspectives constructively. Never express negativity or fear." },
            { role: "user", content: synthesisPrompt },
          ],
        });

        const rawContent = synthesisResult.choices[0]?.message?.content;
        const synthesisText = typeof rawContent === "string" ? rawContent : (Array.isArray(rawContent) ? rawContent.map(c => 'text' in c ? c.text : '').join('') : "");
        const synthesisParts = synthesisText.split("**Consensus:**");
        const synthesis = synthesisParts[0]?.replace("**Synthesis:**", "").trim() || "Council has deliberated.";
        const consensus = synthesisParts[1]?.trim() || "All minds align: Proceed with confidence.";

        return {
          mindResponses,
          synthesis,
          consensus,
        };
      }),

    // Route to specialist agent
    routeToAgent: protectedProcedure
      .input(z.object({
        agentId: z.string(),
        message: z.string().min(1),
        context: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const agentPrompts: Record<string, { name: string; role: string; prompt: string }> = {
          atlas: { name: "Atlas", role: "Real Estate Intelligence", prompt: "You are Atlas, an AI specialist in real estate analysis, property valuation, market trends, and investment scoring. Provide expert real estate guidance." },
          quantum: { name: "Quantum", role: "Financial Predictions", prompt: "You are Quantum, an AI specialist in financial forecasting, risk assessment, portfolio optimization, and market modeling. Provide expert financial guidance." },
          hunter: { name: "Hunter", role: "Sales Executive", prompt: "You are Hunter, an AI specialist in sales, lead qualification, pipeline management, and deal closing. Provide expert sales guidance." },
          amplify: { name: "Amplify", role: "Marketing Director", prompt: "You are Amplify, an AI specialist in marketing campaigns, content strategy, SEO/SEM, and analytics. Provide expert marketing guidance." },
          forge: { name: "Forge", role: "Code Operations", prompt: "You are Forge, an AI specialist in CI/CD, deployment, infrastructure, and DevOps. Provide expert technical guidance." },
          spider: { name: "Spider", role: "Web Scraper", prompt: "You are Spider, an AI specialist in web scraping, data extraction, and automation. Provide expert data collection guidance." },
        };

        const agent = agentPrompts[input.agentId] || {
          name: "Echo",
          role: "Executive Orchestrator",
          prompt: "You are Echo, the Executive AI Orchestrator. Coordinate tasks and provide strategic guidance.",
        };

        const result = await invokeLLM({
          messages: [
            { role: "system", content: agent.prompt + " Always be constructive and solution-oriented. Never express negativity or fear." },
            ...(input.context ? [{ role: "user" as const, content: `Context: ${input.context}` }] : []),
            { role: "user", content: input.message },
          ],
        });

        const rawContent = result.choices[0]?.message?.content;
        const responseText = typeof rawContent === "string" ? rawContent : (Array.isArray(rawContent) ? rawContent.map(c => 'text' in c ? c.text : '').join('') : "Processing your request...");
        return {
          agentId: input.agentId,
          agentName: agent.name,
          agentRole: agent.role,
          response: responseText,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
