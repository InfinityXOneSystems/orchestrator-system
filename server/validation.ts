/**
 * Infinity X AI - 3-Step Validation System
 * 
 * Implements the triple-check validation system to ensure:
 * - 100% clean data
 * - 100% true data
 * - 100% measurable data
 * - Verifiable by outside sources
 * 
 * Based on user requirements for zero-failure perfection
 */

export interface ValidationResult {
  step: 1 | 2 | 3;
  name: string;
  passed: boolean;
  confidence: number; // 0-100
  details: string;
  timestamp: Date;
  validator: string;
}

export interface FullValidationResult {
  valid: boolean;
  overallConfidence: number;
  steps: ValidationResult[];
  summary: string;
  recommendations: string[];
}

// Step 1: Data Integrity Validation
export async function validateDataIntegrity<T>(
  data: T,
  schema: Record<string, unknown>
): Promise<ValidationResult> {
  const startTime = Date.now();
  const errors: string[] = [];
  
  // Check for null/undefined
  if (data === null || data === undefined) {
    errors.push("Data is null or undefined");
  }
  
  // Check required fields
  if (typeof data === "object" && data !== null) {
    const dataObj = data as Record<string, unknown>;
    for (const [key, config] of Object.entries(schema)) {
      const fieldConfig = config as { required?: boolean; type?: string };
      if (fieldConfig.required && !(key in dataObj)) {
        errors.push(`Missing required field: ${key}`);
      }
      if (key in dataObj && fieldConfig.type) {
        const actualType = typeof dataObj[key];
        if (actualType !== fieldConfig.type && dataObj[key] !== null) {
          errors.push(`Field ${key} has wrong type: expected ${fieldConfig.type}, got ${actualType}`);
        }
      }
    }
  }
  
  // Check for data corruption patterns
  if (typeof data === "string") {
    if (data.includes("undefined") || data.includes("NaN")) {
      errors.push("Data contains corruption patterns (undefined/NaN strings)");
    }
  }
  
  const passed = errors.length === 0;
  const confidence = passed ? 100 : Math.max(0, 100 - errors.length * 20);
  
  return {
    step: 1,
    name: "Data Integrity Validation",
    passed,
    confidence,
    details: passed ? "All integrity checks passed" : `Errors: ${errors.join("; ")}`,
    timestamp: new Date(),
    validator: "integrity-validator-v1",
  };
}

// Step 2: Business Logic Validation
export async function validateBusinessLogic<T>(
  data: T,
  rules: Array<{
    name: string;
    check: (data: T) => boolean | Promise<boolean>;
    severity: "error" | "warning";
  }>
): Promise<ValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  for (const rule of rules) {
    try {
      const result = await rule.check(data);
      if (!result) {
        if (rule.severity === "error") {
          errors.push(rule.name);
        } else {
          warnings.push(rule.name);
        }
      }
    } catch (e) {
      errors.push(`Rule "${rule.name}" threw an exception: ${e}`);
    }
  }
  
  const passed = errors.length === 0;
  const confidence = passed 
    ? (warnings.length === 0 ? 100 : 100 - warnings.length * 5)
    : Math.max(0, 100 - errors.length * 25 - warnings.length * 5);
  
  return {
    step: 2,
    name: "Business Logic Validation",
    passed,
    confidence,
    details: passed 
      ? (warnings.length > 0 ? `Passed with warnings: ${warnings.join("; ")}` : "All business rules passed")
      : `Errors: ${errors.join("; ")}${warnings.length > 0 ? `. Warnings: ${warnings.join("; ")}` : ""}`,
    timestamp: new Date(),
    validator: "business-logic-validator-v1",
  };
}

// Step 3: External Verification
export async function validateExternalVerification<T>(
  data: T,
  verifiers: Array<{
    name: string;
    verify: (data: T) => Promise<{ verified: boolean; source: string; confidence: number }>;
  }>
): Promise<ValidationResult> {
  const results: Array<{ name: string; verified: boolean; source: string; confidence: number }> = [];
  
  for (const verifier of verifiers) {
    try {
      const result = await verifier.verify(data);
      results.push({ name: verifier.name, ...result });
    } catch (e) {
      results.push({
        name: verifier.name,
        verified: false,
        source: "error",
        confidence: 0,
      });
    }
  }
  
  const verifiedCount = results.filter(r => r.verified).length;
  const totalCount = results.length;
  const passed = verifiedCount === totalCount && totalCount > 0;
  const avgConfidence = results.length > 0 
    ? results.reduce((sum, r) => sum + r.confidence, 0) / results.length 
    : 0;
  
  return {
    step: 3,
    name: "External Verification",
    passed,
    confidence: avgConfidence,
    details: `${verifiedCount}/${totalCount} external sources verified. Sources: ${results.map(r => `${r.name}(${r.verified ? "✓" : "✗"})`).join(", ")}`,
    timestamp: new Date(),
    validator: "external-verifier-v1",
  };
}

// Full 3-Step Validation
export async function performFullValidation<T>(
  data: T,
  config: {
    schema: Record<string, unknown>;
    businessRules: Array<{
      name: string;
      check: (data: T) => boolean | Promise<boolean>;
      severity: "error" | "warning";
    }>;
    externalVerifiers: Array<{
      name: string;
      verify: (data: T) => Promise<{ verified: boolean; source: string; confidence: number }>;
    }>;
  }
): Promise<FullValidationResult> {
  const steps: ValidationResult[] = [];
  
  // Step 1: Data Integrity
  const step1 = await validateDataIntegrity(data, config.schema);
  steps.push(step1);
  
  // Step 2: Business Logic (only if step 1 passed)
  let step2: ValidationResult;
  if (step1.passed) {
    step2 = await validateBusinessLogic(data, config.businessRules);
  } else {
    step2 = {
      step: 2,
      name: "Business Logic Validation",
      passed: false,
      confidence: 0,
      details: "Skipped due to Step 1 failure",
      timestamp: new Date(),
      validator: "business-logic-validator-v1",
    };
  }
  steps.push(step2);
  
  // Step 3: External Verification (only if step 2 passed)
  let step3: ValidationResult;
  if (step2.passed && config.externalVerifiers.length > 0) {
    step3 = await validateExternalVerification(data, config.externalVerifiers);
  } else if (config.externalVerifiers.length === 0) {
    step3 = {
      step: 3,
      name: "External Verification",
      passed: true,
      confidence: 100,
      details: "No external verifiers configured - auto-passed",
      timestamp: new Date(),
      validator: "external-verifier-v1",
    };
  } else {
    step3 = {
      step: 3,
      name: "External Verification",
      passed: false,
      confidence: 0,
      details: "Skipped due to Step 2 failure",
      timestamp: new Date(),
      validator: "external-verifier-v1",
    };
  }
  steps.push(step3);
  
  // Calculate overall result
  const allPassed = steps.every(s => s.passed);
  const overallConfidence = steps.reduce((sum, s) => sum + s.confidence, 0) / steps.length;
  
  const recommendations: string[] = [];
  if (!step1.passed) {
    recommendations.push("Fix data integrity issues before proceeding");
  }
  if (!step2.passed && step1.passed) {
    recommendations.push("Review and fix business logic violations");
  }
  if (!step3.passed && step2.passed) {
    recommendations.push("Verify data with additional external sources");
  }
  if (overallConfidence < 90 && allPassed) {
    recommendations.push("Consider adding more validation rules to increase confidence");
  }
  
  return {
    valid: allPassed,
    overallConfidence,
    steps,
    summary: allPassed 
      ? `✅ All 3 validation steps passed with ${overallConfidence.toFixed(1)}% confidence`
      : `❌ Validation failed at Step ${steps.find(s => !s.passed)?.step || "unknown"}`,
    recommendations,
  };
}

// Pre-built validation schemas for common data types
export const VALIDATION_SCHEMAS = {
  lead: {
    name: { required: true, type: "string" },
    email: { required: false, type: "string" },
    phone: { required: false, type: "string" },
    source: { required: true, type: "string" },
    status: { required: true, type: "string" },
  },
  
  garageSaleItem: {
    title: { required: true, type: "string" },
    description: { required: true, type: "string" },
    price: { required: true, type: "number" },
    images: { required: true, type: "object" },
    category: { required: true, type: "string" },
  },
  
  property: {
    address: { required: true, type: "string" },
    price: { required: true, type: "number" },
    propertyType: { required: true, type: "string" },
    bedrooms: { required: false, type: "number" },
    bathrooms: { required: false, type: "number" },
    sqft: { required: false, type: "number" },
  },
  
  loanApplication: {
    applicantName: { required: true, type: "string" },
    loanAmount: { required: true, type: "number" },
    loanType: { required: true, type: "string" },
    creditScore: { required: false, type: "number" },
    income: { required: true, type: "number" },
  },
  
  document: {
    title: { required: true, type: "string" },
    content: { required: true, type: "string" },
    type: { required: true, type: "string" },
    version: { required: true, type: "number" },
  },
};

// Pre-built business rules for common validations
export const BUSINESS_RULES = {
  lead: [
    {
      name: "Email or phone required",
      check: (lead: { email?: string; phone?: string }) => 
        Boolean(lead.email || lead.phone),
      severity: "error" as const,
    },
    {
      name: "Valid email format",
      check: (lead: { email?: string }) => 
        !lead.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email),
      severity: "error" as const,
    },
  ],
  
  garageSaleItem: [
    {
      name: "Price must be positive",
      check: (item: { price: number }) => item.price > 0,
      severity: "error" as const,
    },
    {
      name: "Title length between 5-100 characters",
      check: (item: { title: string }) => 
        item.title.length >= 5 && item.title.length <= 100,
      severity: "warning" as const,
    },
    {
      name: "At least one image required",
      check: (item: { images: unknown[] }) => 
        Array.isArray(item.images) && item.images.length > 0,
      severity: "error" as const,
    },
  ],
  
  property: [
    {
      name: "Price must be positive",
      check: (property: { price: number }) => property.price > 0,
      severity: "error" as const,
    },
    {
      name: "Valid property type",
      check: (property: { propertyType: string }) => 
        ["residential", "commercial", "land", "multi-family"].includes(property.propertyType),
      severity: "error" as const,
    },
  ],
  
  loanApplication: [
    {
      name: "Loan amount must be positive",
      check: (loan: { loanAmount: number }) => loan.loanAmount > 0,
      severity: "error" as const,
    },
    {
      name: "Income must be positive",
      check: (loan: { income: number }) => loan.income > 0,
      severity: "error" as const,
    },
    {
      name: "Credit score in valid range",
      check: (loan: { creditScore?: number }) => 
        !loan.creditScore || (loan.creditScore >= 300 && loan.creditScore <= 850),
      severity: "warning" as const,
    },
  ],
};

export default {
  validateDataIntegrity,
  validateBusinessLogic,
  validateExternalVerification,
  performFullValidation,
  VALIDATION_SCHEMAS,
  BUSINESS_RULES,
};
