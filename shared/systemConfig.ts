/**
 * Infinity X AI - Universal System Configuration
 * 
 * This configuration wires together all systems:
 * - Manus Console Integration
 * - Infinity XOS Orchestrator
 * - GitHub Repositories
 * - Google Workspace
 * - Google Cloud Platform
 * - Vision Cortex Intelligence
 * 
 * Based on SYSTEM_CANON.md and DEVELOPER_HANDOFF.md
 */

export const SYSTEM_CONFIG = {
  // System Identity
  identity: {
    name: "Infinity X AI",
    version: "1.0.0",
    codename: "Aether",
    status: "ACTIVE",
    authority: "ABSOLUTE",
  },

  // Canonical Hierarchy (from SYSTEM_CANON.md)
  hierarchy: {
    parentEntity: "Infinity X One Systems",
    operatingSystem: "Infinity XOS",
    intelligenceCore: "Vision Cortex",
    executionSpine: "Orchestrator",
    builder: "Quantum X Builder",
  },

  // Orchestrator Endpoints (from DEVELOPER_HANDOFF.md)
  orchestrator: {
    primary: "https://orchestrator-896380409704.us-east1.run.app",
    secondary: "https://orchestrator-896380409704.us-central1.run.app",
    endpoints: {
      // LLM Interface
      gptChat: "/gpt/chat",
      gptCustom: "/gpt/custom",
      mcpCommand: "/mcp/gpt_command",
      // Control Plane
      health: "/health",
      ready: "/ready",
      rehydrate: "/rehydrate",
      telemetry: "/telemetry",
      echoTick: "/echo/tick",
      echoBootstrap: "/echo/bootstrap",
      // GitHub Connector
      githubRepos: "/connect/github/repos",
      githubCommit: "/connect/github/commit",
      githubBranch: "/connect/github/branch",
      githubPR: "/connect/github/pr",
      githubActions: "/connect/github/actions/run",
      githubAudit: "/connect/github/audit",
      // Google Workspace Connector
      gworkspaceDrive: "/connect/gworkspace/drive",
      gworkspaceSheets: "/connect/gworkspace/sheets",
      gworkspaceGmail: "/connect/gworkspace/gmail",
      gworkspaceCalendar: "/connect/gworkspace/calendar",
      gworkspaceUsers: "/connect/gworkspace/users",
      // Google Cloud Connector
      gcloudProjects: "/connect/gcloud/projects",
      gcloudResources: "/connect/gcloud/resources",
      gcloudDeploy: "/connect/gcloud/deploy",
      gcloudLogs: "/connect/gcloud/logs",
      gcloudPolicy: "/connect/gcloud/policy/validate",
      // Hostinger Connector
      hostingerSites: "/connect/hostinger/sites",
      hostingerDeploy: "/connect/hostinger/deploy",
      hostingerDNS: "/connect/hostinger/dns",
      hostingerLogs: "/connect/hostinger/logs",
    },
  },

  // Multi-Domain Architecture
  domains: {
    primary: "infinityxai.com",
    intelligence: "infinityxoneintelligence.com",
    systems: "infinityxonesystems.com",
    allowed: ["infinityxai.com", "infinityxoneintelligence.com", "infinityxonesystems.com"],
  },

  // GitHub Repositories
  repositories: {
    canonical: "InfinityXOneSystems/infinity-xos",
    frontend: "InfinityXOneSystems/infinity-frontend",
    matrix: "InfinityXOneSystems/infinity-matrix",
    orchestrator: "InfinityXOneSystems/alpha-gpt-orchestrator",
    automation: "InfinityXOneSystems/automation",
    autonomousBuilder: "InfinityXOneSystems/autonomous_builder",
    backup: "InfinityXOneSystems/backup",
    test: "InfinityXOneSystems/test",
    documentation: "InfinityXOneSystems/infinity-documentation",
    realEstateIntel: "InfinityXOneSystems/infinity-real-estate-intelligence",
    aiPlatform: "InfinityXOneSystems/infinity-ai-platform",
    dataPlatform: "InfinityXOneSystems/infinity-data-platform",
    infrastructure: "InfinityXOneSystems/infinity-infrastructure",
  },

  // Subsystems (from SYSTEM_CANON.md)
  subsystems: [
    "Infinity Intelligence",
    "Real Estate Intelligence",
    "Doc Evolution System",
    "Taxonomy System",
    "Memory System",
    "GPT Automation System",
    "Auto-Template System",
    "Crawler System",
    "Analytics & Scoring Engines",
  ],

  // Autonomy Configuration
  autonomy: {
    level: "L7", // Self-governing
    protocols: ["110%", "1000 system map", "parallel capabilities"],
    validation: {
      steps: 3, // Triple-check validation
      requirements: ["clean", "true", "measurable", "verifiable"],
    },
    recovery: {
      meanTime: "30s",
      rollbackLevels: 1,
      autoHeal: true,
      autoFix: true,
      autoRestart: true,
    },
  },

  // AI Control Modes
  controlModes: {
    fullAuto: {
      id: "full_auto",
      name: "Full Autonomous",
      description: "AI handles everything automatically",
      humanIntervention: false,
    },
    hybrid: {
      id: "hybrid",
      name: "Hybrid",
      description: "AI handles routine tasks, human approves major decisions",
      humanIntervention: "on_major_decisions",
    },
    manual: {
      id: "manual",
      name: "Manual Control",
      description: "Human controls everything, AI assists",
      humanIntervention: true,
    },
  },

  // Mobile App Configuration
  mobile: {
    platforms: ["ios", "android"],
    framework: "react-native-expo",
    features: [
      "push_notifications",
      "biometric_auth",
      "offline_mode",
      "real_time_sync",
      "voice_commands",
      "camera_integration",
    ],
    stores: {
      ios: {
        appId: "com.infinityxai.mobile",
        bundleId: "com.infinityxai.mobile",
      },
      android: {
        packageName: "com.infinityxai.mobile",
        applicationId: "com.infinityxai.mobile",
      },
    },
  },

  // Design System
  design: {
    colors: {
      primary: "#0066FF", // Electric Blue
      secondary: "#39FF14", // Neon Electric Green
      accent: "#00D4FF", // Cyan
      background: {
        dark: "#050505",
        gradient: "linear-gradient(135deg, #0a1628 0%, #050505 50%, #0a1628 100%)",
      },
      status: {
        go: "#39FF14", // Electric Green
        slow: "#FFD700", // Electric Yellow
        stop: "#FF4444", // Electric Red
      },
    },
    fonts: {
      primary: "Inter",
      display: "Orbitron",
      mono: "JetBrains Mono",
    },
  },

  // Integration Status
  integrations: {
    manus: { enabled: true, status: "connected" },
    github: { enabled: true, status: "connected" },
    googleWorkspace: { enabled: true, status: "pending_auth" },
    googleCloud: { enabled: true, status: "pending_auth" },
    firestore: { enabled: true, status: "connected" },
    twilio: { enabled: true, status: "pending_config" },
    sendgrid: { enabled: true, status: "pending_config" },
    stripe: { enabled: true, status: "pending_config" },
  },
} as const;

export type SystemConfig = typeof SYSTEM_CONFIG;
export default SYSTEM_CONFIG;
