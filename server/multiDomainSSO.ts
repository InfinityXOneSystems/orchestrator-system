/**
 * Infinity X AI - Multi-Domain SSO
 * 
 * Shared authentication across:
 * - infinityxonesystems.com
 * - infinityxoneintelligence.com
 * - infinityxai.com
 * 
 * Features:
 * - Unified session management
 * - Cross-domain token exchange
 * - Domain-specific routing
 * - Consistent branding
 */

// ============ Types ============

export interface Domain {
  id: string;
  hostname: string;
  displayName: string;
  description: string;
  isPrimary: boolean;
  isActive: boolean;
  features: string[];
  branding: DomainBranding;
  ssoConfig: SSOConfig;
  createdAt: Date;
  updatedAt: Date;
}

export interface DomainBranding {
  logo: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  tagline: string;
}

export interface SSOConfig {
  enabled: boolean;
  provider: "manus" | "google" | "azure" | "custom";
  clientId?: string;
  allowedRedirects: string[];
  sessionDuration: number; // hours
  requireMFA: boolean;
  allowedRoles: string[];
}

export interface SSOSession {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  userRole: string;
  domains: string[]; // Domains this session is valid for
  token: string;
  refreshToken?: string;
  expiresAt: Date;
  createdAt: Date;
  lastActivityAt: Date;
  metadata: Record<string, unknown>;
}

export interface TokenExchangeRequest {
  sourceToken: string;
  sourceDomain: string;
  targetDomain: string;
  requestedScopes?: string[];
}

export interface TokenExchangeResponse {
  success: boolean;
  token?: string;
  expiresAt?: Date;
  error?: string;
}

// ============ Domain Configurations ============

export const INFINITY_DOMAINS: Domain[] = [
  {
    id: "infinity-systems",
    hostname: "infinityxonesystems.com",
    displayName: "Infinity X One Systems",
    description: "Enterprise automation and AI orchestration platform",
    isPrimary: true,
    isActive: true,
    features: [
      "ai_orchestration",
      "workflow_automation",
      "system_monitoring",
      "lead_management",
      "billing",
    ],
    branding: {
      logo: "/logos/infinity-systems.svg",
      favicon: "/favicons/infinity-systems.ico",
      primaryColor: "#00D4FF",
      secondaryColor: "#0A0F1C",
      accentColor: "#7C3AED",
      fontFamily: "Inter, system-ui, sans-serif",
      tagline: "Autonomous Intelligence for Enterprise",
    },
    ssoConfig: {
      enabled: true,
      provider: "manus",
      allowedRedirects: [
        "https://infinityxonesystems.com/callback",
        "https://app.infinityxonesystems.com/callback",
      ],
      sessionDuration: 24,
      requireMFA: false,
      allowedRoles: ["admin", "user", "viewer"],
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "infinity-intelligence",
    hostname: "infinityxoneintelligence.com",
    displayName: "Infinity X One Intelligence",
    description: "Real estate and loan intelligence platform",
    isPrimary: false,
    isActive: true,
    features: [
      "real_estate_analysis",
      "loan_qualification",
      "market_trends",
      "investment_scoring",
      "document_generation",
    ],
    branding: {
      logo: "/logos/infinity-intelligence.svg",
      favicon: "/favicons/infinity-intelligence.ico",
      primaryColor: "#10B981",
      secondaryColor: "#0A0F1C",
      accentColor: "#F59E0B",
      fontFamily: "Inter, system-ui, sans-serif",
      tagline: "Intelligence-Driven Real Estate & Finance",
    },
    ssoConfig: {
      enabled: true,
      provider: "manus",
      allowedRedirects: [
        "https://infinityxoneintelligence.com/callback",
        "https://app.infinityxoneintelligence.com/callback",
      ],
      sessionDuration: 24,
      requireMFA: false,
      allowedRoles: ["admin", "user", "agent", "viewer"],
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "infinity-ai",
    hostname: "infinityxai.com",
    displayName: "Infinity X AI",
    description: "Personal and business AI assistant platform",
    isPrimary: false,
    isActive: true,
    features: [
      "ai_assistant",
      "garage_sale",
      "personal_automation",
      "voice_ai",
      "email_ai",
    ],
    branding: {
      logo: "/logos/infinity-ai.svg",
      favicon: "/favicons/infinity-ai.ico",
      primaryColor: "#8B5CF6",
      secondaryColor: "#0A0F1C",
      accentColor: "#EC4899",
      fontFamily: "Inter, system-ui, sans-serif",
      tagline: "Your AI Partner for Life & Business",
    },
    ssoConfig: {
      enabled: true,
      provider: "manus",
      allowedRedirects: [
        "https://infinityxai.com/callback",
        "https://app.infinityxai.com/callback",
      ],
      sessionDuration: 168, // 7 days for personal use
      requireMFA: false,
      allowedRoles: ["admin", "user", "free"],
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============ SSO Manager ============

export class MultiDomainSSOManager {
  private domains: Map<string, Domain> = new Map();
  private sessions: Map<string, SSOSession> = new Map();
  private userSessions: Map<string, string[]> = new Map(); // userId -> sessionIds

  constructor() {
    // Initialize with default domains
    for (const domain of INFINITY_DOMAINS) {
      this.domains.set(domain.id, domain);
    }
  }

  // Domain Management
  getDomain(domainId: string): Domain | undefined {
    return this.domains.get(domainId);
  }

  getDomainByHostname(hostname: string): Domain | undefined {
    return Array.from(this.domains.values()).find(d => d.hostname === hostname);
  }

  getAllDomains(): Domain[] {
    return Array.from(this.domains.values());
  }

  getActiveDomains(): Domain[] {
    return this.getAllDomains().filter(d => d.isActive);
  }

  getPrimaryDomain(): Domain | undefined {
    return this.getAllDomains().find(d => d.isPrimary);
  }

  updateDomain(domainId: string, updates: Partial<Domain>): Domain | undefined {
    const domain = this.domains.get(domainId);
    if (domain) {
      Object.assign(domain, updates, { updatedAt: new Date() });
      return domain;
    }
    return undefined;
  }

  // Session Management
  createSession(
    userId: string,
    userEmail: string,
    userName: string,
    userRole: string,
    domains: string[] = []
  ): SSOSession {
    const now = new Date();
    const primaryDomain = this.getPrimaryDomain();
    const sessionDuration = primaryDomain?.ssoConfig.sessionDuration || 24;

    const session: SSOSession = {
      id: `sess-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      userEmail,
      userName,
      userRole,
      domains: domains.length > 0 ? domains : this.getActiveDomains().map(d => d.id),
      token: this.generateToken(),
      refreshToken: this.generateToken(),
      expiresAt: new Date(now.getTime() + sessionDuration * 60 * 60 * 1000),
      createdAt: now,
      lastActivityAt: now,
      metadata: {},
    };

    this.sessions.set(session.id, session);

    // Track user sessions
    const userSessionIds = this.userSessions.get(userId) || [];
    userSessionIds.push(session.id);
    this.userSessions.set(userId, userSessionIds);

    return session;
  }

  private generateToken(): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let token = "";
    for (let i = 0; i < 64; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  }

  getSession(sessionId: string): SSOSession | undefined {
    const session = this.sessions.get(sessionId);
    if (session && session.expiresAt > new Date()) {
      return session;
    }
    return undefined;
  }

  getSessionByToken(token: string): SSOSession | undefined {
    return Array.from(this.sessions.values()).find(
      s => s.token === token && s.expiresAt > new Date()
    );
  }

  getUserSessions(userId: string): SSOSession[] {
    const sessionIds = this.userSessions.get(userId) || [];
    return sessionIds
      .map(id => this.sessions.get(id))
      .filter((s): s is SSOSession => s !== undefined && s.expiresAt > new Date());
  }

  refreshSession(sessionId: string): SSOSession | undefined {
    const session = this.sessions.get(sessionId);
    if (!session) return undefined;

    const primaryDomain = this.getPrimaryDomain();
    const sessionDuration = primaryDomain?.ssoConfig.sessionDuration || 24;

    session.token = this.generateToken();
    session.expiresAt = new Date(Date.now() + sessionDuration * 60 * 60 * 1000);
    session.lastActivityAt = new Date();

    return session;
  }

  invalidateSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (session) {
      this.sessions.delete(sessionId);
      
      const userSessionIds = this.userSessions.get(session.userId) || [];
      this.userSessions.set(
        session.userId,
        userSessionIds.filter(id => id !== sessionId)
      );
      
      return true;
    }
    return false;
  }

  invalidateAllUserSessions(userId: string): number {
    const sessionIds = this.userSessions.get(userId) || [];
    let count = 0;
    
    for (const sessionId of sessionIds) {
      if (this.sessions.delete(sessionId)) {
        count++;
      }
    }
    
    this.userSessions.delete(userId);
    return count;
  }

  // Token Exchange
  exchangeToken(request: TokenExchangeRequest): TokenExchangeResponse {
    const sourceSession = this.getSessionByToken(request.sourceToken);
    if (!sourceSession) {
      return { success: false, error: "Invalid source token" };
    }

    const sourceDomain = this.getDomainByHostname(request.sourceDomain);
    const targetDomain = this.getDomainByHostname(request.targetDomain);

    if (!sourceDomain || !targetDomain) {
      return { success: false, error: "Invalid domain" };
    }

    if (!sourceSession.domains.includes(targetDomain.id)) {
      return { success: false, error: "Session not authorized for target domain" };
    }

    // Check if target domain allows the user's role
    if (!targetDomain.ssoConfig.allowedRoles.includes(sourceSession.userRole)) {
      return { success: false, error: "User role not allowed on target domain" };
    }

    // Generate new token for target domain
    const newToken = this.generateToken();
    const expiresAt = new Date(Date.now() + targetDomain.ssoConfig.sessionDuration * 60 * 60 * 1000);

    // Update session with new token (in production, might create separate token)
    sourceSession.lastActivityAt = new Date();

    return {
      success: true,
      token: newToken,
      expiresAt,
    };
  }

  // Validation
  validateSession(token: string, hostname: string): {
    valid: boolean;
    session?: SSOSession;
    domain?: Domain;
    error?: string;
  } {
    const session = this.getSessionByToken(token);
    if (!session) {
      return { valid: false, error: "Invalid or expired session" };
    }

    const domain = this.getDomainByHostname(hostname);
    if (!domain) {
      return { valid: false, error: "Unknown domain" };
    }

    if (!domain.ssoConfig.enabled) {
      return { valid: false, error: "SSO not enabled for this domain" };
    }

    if (!session.domains.includes(domain.id)) {
      return { valid: false, error: "Session not valid for this domain" };
    }

    if (!domain.ssoConfig.allowedRoles.includes(session.userRole)) {
      return { valid: false, error: "User role not authorized" };
    }

    // Update last activity
    session.lastActivityAt = new Date();

    return { valid: true, session, domain };
  }

  // Statistics
  getStats(): {
    totalDomains: number;
    activeDomains: number;
    totalSessions: number;
    activeSessions: number;
    uniqueUsers: number;
  } {
    const now = new Date();
    const sessions = Array.from(this.sessions.values());
    const activeSessions = sessions.filter(s => s.expiresAt > now);

    return {
      totalDomains: this.domains.size,
      activeDomains: this.getActiveDomains().length,
      totalSessions: sessions.length,
      activeSessions: activeSessions.length,
      uniqueUsers: this.userSessions.size,
    };
  }

  // Cleanup
  cleanupExpiredSessions(): number {
    const now = new Date();
    let cleaned = 0;

    for (const [sessionId, session] of Array.from(this.sessions.entries())) {
      if (session.expiresAt <= now) {
        this.sessions.delete(sessionId);
        
        const userSessionIds = this.userSessions.get(session.userId) || [];
        this.userSessions.set(
          session.userId,
          userSessionIds.filter(id => id !== sessionId)
        );
        
        cleaned++;
      }
    }

    return cleaned;
  }
}

// Export singleton instance
export const multiDomainSSO = new MultiDomainSSOManager();

export default MultiDomainSSOManager;
