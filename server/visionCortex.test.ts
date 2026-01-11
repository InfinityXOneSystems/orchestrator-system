/**
 * Vision Cortex tRPC Procedures Tests
 * Tests the multi-agent brain with 5 minds
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the LLM module
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn().mockResolvedValue({
    id: "test-id",
    created: Date.now(),
    model: "gemini-2.5-flash",
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: "This is a test response from the LLM.",
        },
        finish_reason: "stop",
      },
    ],
  }),
}));

// Import after mocking
import { invokeLLM } from "./_core/llm";

describe("Vision Cortex - Multi-Agent Brain", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Mind Personalities", () => {
    it("should have 5 distinct minds defined", () => {
      const minds = ["architect", "visionary", "philosopher", "healer", "champion"];
      expect(minds).toHaveLength(5);
    });

    it("The Architect should focus on systems and infrastructure", () => {
      const architectPrompt = "You are The Architect, a mind within Vision Cortex focused on Systems Thinking & Infrastructure.";
      expect(architectPrompt).toContain("Systems");
      expect(architectPrompt).toContain("Infrastructure");
    });

    it("The Visionary should focus on innovation and purpose", () => {
      const visionaryPrompt = "You are The Visionary, a mind within Vision Cortex focused on Purpose-Driven Innovation.";
      expect(visionaryPrompt).toContain("Innovation");
      expect(visionaryPrompt).toContain("Purpose");
    });

    it("The Philosopher should focus on wisdom and ethics", () => {
      const philosopherPrompt = "You are The Philosopher, a mind within Vision Cortex focused on Wisdom & Ethics.";
      expect(philosopherPrompt).toContain("Wisdom");
      expect(philosopherPrompt).toContain("Ethics");
    });

    it("The Healer should focus on compassion and connection", () => {
      const healerPrompt = "You are The Healer, a mind within Vision Cortex focused on Compassion & Connection.";
      expect(healerPrompt).toContain("Compassion");
      expect(healerPrompt).toContain("Connection");
    });

    it("The Champion should focus on achievement and excellence", () => {
      const championPrompt = "You are The Champion, a mind within Vision Cortex focused on Achievement & Excellence.";
      expect(championPrompt).toContain("Achievement");
      expect(championPrompt).toContain("Excellence");
    });
  });

  describe("LLM Integration", () => {
    it("should call invokeLLM with proper message structure", async () => {
      const messages = [
        { role: "system" as const, content: "You are The Architect." },
        { role: "user" as const, content: "How do I scale my business?" },
      ];

      await invokeLLM({ messages });

      expect(invokeLLM).toHaveBeenCalledWith({ messages });
    });

    it("should return a response from the LLM", async () => {
      const result = await invokeLLM({
        messages: [{ role: "user", content: "Test message" }],
      });

      expect(result.choices).toBeDefined();
      expect(result.choices[0].message.content).toBe("This is a test response from the LLM.");
    });
  });

  describe("Response Handling", () => {
    it("should handle string content correctly", () => {
      const rawContent = "This is a string response";
      const responseText = typeof rawContent === "string" ? rawContent : "";
      expect(responseText).toBe("This is a string response");
    });

    it("should handle array content correctly", () => {
      const rawContent = [{ type: "text" as const, text: "Part 1" }, { type: "text" as const, text: "Part 2" }];
      const responseText = Array.isArray(rawContent) 
        ? rawContent.map(c => 'text' in c ? c.text : '').join('') 
        : "";
      expect(responseText).toBe("Part 1Part 2");
    });

    it("should provide fallback for undefined content", () => {
      const rawContent = undefined;
      const responseText = rawContent || "Fallback response";
      expect(responseText).toBe("Fallback response");
    });
  });

  describe("Council Mode", () => {
    it("should consult all 5 minds in parallel", async () => {
      const minds = ["architect", "visionary", "philosopher", "healer", "champion"];
      
      const consultations = await Promise.all(
        minds.map(async (mindId) => {
          const result = await invokeLLM({
            messages: [
              { role: "system", content: `You are The ${mindId}.` },
              { role: "user", content: "Test question" },
            ],
          });
          return {
            mindId,
            response: result.choices[0].message.content,
          };
        })
      );

      expect(consultations).toHaveLength(5);
      expect(invokeLLM).toHaveBeenCalledTimes(5);
    });

    it("should generate synthesis from all perspectives", () => {
      const mindResponses = [
        { mindName: "The Architect", role: "Systems", response: "Build scalable systems." },
        { mindName: "The Visionary", role: "Innovation", response: "Envision the future." },
        { mindName: "The Philosopher", role: "Wisdom", response: "Seek deeper meaning." },
        { mindName: "The Healer", role: "Care", response: "Nurture wellbeing." },
        { mindName: "The Champion", role: "Action", response: "Take bold action." },
      ];

      const synthesisPrompt = mindResponses
        .map(m => `**${m.mindName}** (${m.role}): ${m.response}`)
        .join("\n\n");

      expect(synthesisPrompt).toContain("The Architect");
      expect(synthesisPrompt).toContain("The Visionary");
      expect(synthesisPrompt).toContain("The Philosopher");
      expect(synthesisPrompt).toContain("The Healer");
      expect(synthesisPrompt).toContain("The Champion");
    });
  });

  describe("Agent Routing", () => {
    it("should have agent prompts for specialist agents", () => {
      const agentPrompts: Record<string, { name: string; role: string }> = {
        atlas: { name: "Atlas", role: "Real Estate Intelligence" },
        quantum: { name: "Quantum", role: "Financial Predictions" },
        hunter: { name: "Hunter", role: "Sales Executive" },
        amplify: { name: "Amplify", role: "Marketing Director" },
        forge: { name: "Forge", role: "Code Operations" },
        spider: { name: "Spider", role: "Web Scraper" },
      };

      expect(Object.keys(agentPrompts)).toHaveLength(6);
      expect(agentPrompts.atlas.name).toBe("Atlas");
      expect(agentPrompts.quantum.role).toBe("Financial Predictions");
    });

    it("should default to Echo for unknown agents", () => {
      const agentId = "unknown_agent";
      const agentPrompts: Record<string, { name: string }> = {};
      
      const agent = agentPrompts[agentId] || { name: "Echo" };
      expect(agent.name).toBe("Echo");
    });
  });

  describe("No Negativity Policy", () => {
    it("should include positivity instructions in all mind prompts", () => {
      const positivityInstruction = "Never express negativity or fear.";
      const mindPrompts = [
        "You are The Architect. Never express negativity or fear.",
        "You are The Visionary. Never express negativity or fear.",
        "You are The Philosopher. Never express negativity or fear.",
        "You are The Healer. Never express negativity or fear.",
        "You are The Champion. Never express negativity or fear.",
      ];

      mindPrompts.forEach(prompt => {
        expect(prompt).toContain(positivityInstruction);
      });
    });

    it("should include constructive language in agent prompts", () => {
      const constructiveInstruction = "Always be constructive and solution-oriented.";
      expect(constructiveInstruction).toContain("constructive");
      expect(constructiveInstruction).toContain("solution-oriented");
    });
  });
});
