/**
 * Infinity X AI - Loan Intelligence Engine
 * 
 * Complete loan qualification and analysis:
 * - Credit profile analysis
 * - Debt-to-income calculations
 * - Rate comparison across lenders
 * - Pre-approval recommendations
 * - Document preparation automation
 */

import { invokeLLM } from "./_core/llm";

// ============ Types ============

export interface LoanApplicant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  ssn?: string; // Encrypted in production
  dateOfBirth?: Date;
  employment: EmploymentInfo;
  income: IncomeInfo;
  assets: AssetInfo[];
  liabilities: LiabilityInfo[];
  creditProfile?: CreditProfile;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmploymentInfo {
  status: "employed" | "self-employed" | "retired" | "unemployed";
  employer?: string;
  jobTitle?: string;
  yearsAtJob?: number;
  yearsInIndustry?: number;
  monthlyIncome: number;
}

export interface IncomeInfo {
  primaryIncome: number;
  secondaryIncome?: number;
  bonusIncome?: number;
  rentalIncome?: number;
  investmentIncome?: number;
  otherIncome?: number;
  totalMonthlyIncome: number;
  totalAnnualIncome: number;
}

export interface AssetInfo {
  type: "checking" | "savings" | "investment" | "retirement" | "real_estate" | "vehicle" | "other";
  institution?: string;
  value: number;
  isLiquid: boolean;
}

export interface LiabilityInfo {
  type: "mortgage" | "auto_loan" | "student_loan" | "credit_card" | "personal_loan" | "other";
  creditor: string;
  balance: number;
  monthlyPayment: number;
  interestRate?: number;
  remainingMonths?: number;
}

export interface CreditProfile {
  score: number;
  scoreRange: "poor" | "fair" | "good" | "very_good" | "excellent";
  reportDate: Date;
  accounts: number;
  utilization: number;
  paymentHistory: number;
  derogatoriesCount: number;
  inquiriesLast6Months: number;
  oldestAccountAge: number;
}

export interface LoanProduct {
  id: string;
  lenderId: string;
  lenderName: string;
  productName: string;
  loanType: "conventional" | "fha" | "va" | "usda" | "jumbo" | "heloc" | "personal" | "business";
  purpose: "purchase" | "refinance" | "cash_out" | "debt_consolidation" | "home_improvement" | "business";
  minCreditScore: number;
  maxDTI: number;
  minDownPayment: number;
  interestRate: number;
  apr: number;
  termMonths: number;
  points: number;
  closingCosts: number;
  features: string[];
  restrictions: string[];
}

export interface LoanQualification {
  applicantId: string;
  qualificationDate: Date;
  isQualified: boolean;
  maxLoanAmount: number;
  recommendedLoanAmount: number;
  dti: {
    front: number;
    back: number;
  };
  ltv: number;
  qualifiedProducts: QualifiedProduct[];
  disqualificationReasons?: string[];
  recommendations: string[];
  confidenceScore: number;
}

export interface QualifiedProduct {
  productId: string;
  lenderName: string;
  productName: string;
  loanAmount: number;
  interestRate: number;
  apr: number;
  monthlyPayment: number;
  totalCost: number;
  closingCosts: number;
  score: number; // 0-100 match score
}

export interface LoanComparison {
  products: QualifiedProduct[];
  bestOverall: QualifiedProduct;
  lowestRate: QualifiedProduct;
  lowestPayment: QualifiedProduct;
  lowestTotalCost: QualifiedProduct;
  analysis: string;
}

// ============ Sample Lenders ============

const SAMPLE_LOAN_PRODUCTS: LoanProduct[] = [
  {
    id: "conv-30-standard",
    lenderId: "lender-1",
    lenderName: "First National Bank",
    productName: "30-Year Fixed Conventional",
    loanType: "conventional",
    purpose: "purchase",
    minCreditScore: 620,
    maxDTI: 43,
    minDownPayment: 3,
    interestRate: 6.875,
    apr: 7.125,
    termMonths: 360,
    points: 0,
    closingCosts: 5000,
    features: ["No PMI with 20% down", "Rate lock available"],
    restrictions: ["Primary residence only"],
  },
  {
    id: "conv-15-standard",
    lenderId: "lender-1",
    lenderName: "First National Bank",
    productName: "15-Year Fixed Conventional",
    loanType: "conventional",
    purpose: "purchase",
    minCreditScore: 620,
    maxDTI: 43,
    minDownPayment: 3,
    interestRate: 6.25,
    apr: 6.5,
    termMonths: 180,
    points: 0,
    closingCosts: 4500,
    features: ["Lower rate", "Build equity faster"],
    restrictions: ["Higher monthly payment"],
  },
  {
    id: "fha-30-standard",
    lenderId: "lender-2",
    lenderName: "Community Credit Union",
    productName: "FHA 30-Year Fixed",
    loanType: "fha",
    purpose: "purchase",
    minCreditScore: 580,
    maxDTI: 50,
    minDownPayment: 3.5,
    interestRate: 6.5,
    apr: 7.25,
    termMonths: 360,
    points: 0,
    closingCosts: 4000,
    features: ["Low down payment", "Flexible credit requirements"],
    restrictions: ["MIP required", "Loan limits apply"],
  },
  {
    id: "va-30-standard",
    lenderId: "lender-3",
    lenderName: "Veterans Home Loans",
    productName: "VA 30-Year Fixed",
    loanType: "va",
    purpose: "purchase",
    minCreditScore: 580,
    maxDTI: 41,
    minDownPayment: 0,
    interestRate: 6.25,
    apr: 6.75,
    termMonths: 360,
    points: 0,
    closingCosts: 3500,
    features: ["No down payment", "No PMI", "Competitive rates"],
    restrictions: ["Veterans and active military only"],
  },
  {
    id: "jumbo-30-standard",
    lenderId: "lender-4",
    lenderName: "Premier Mortgage",
    productName: "Jumbo 30-Year Fixed",
    loanType: "jumbo",
    purpose: "purchase",
    minCreditScore: 700,
    maxDTI: 38,
    minDownPayment: 20,
    interestRate: 7.125,
    apr: 7.375,
    termMonths: 360,
    points: 0.5,
    closingCosts: 8000,
    features: ["High loan amounts", "Luxury properties"],
    restrictions: ["Higher credit requirements", "Larger down payment"],
  },
  {
    id: "personal-unsecured",
    lenderId: "lender-5",
    lenderName: "Quick Finance",
    productName: "Personal Loan",
    loanType: "personal",
    purpose: "debt_consolidation",
    minCreditScore: 640,
    maxDTI: 50,
    minDownPayment: 0,
    interestRate: 9.99,
    apr: 10.5,
    termMonths: 60,
    points: 0,
    closingCosts: 500,
    features: ["Fast approval", "No collateral required"],
    restrictions: ["Max $50,000"],
  },
  {
    id: "business-term",
    lenderId: "lender-6",
    lenderName: "Business Capital Partners",
    productName: "Business Term Loan",
    loanType: "business",
    purpose: "business",
    minCreditScore: 650,
    maxDTI: 45,
    minDownPayment: 10,
    interestRate: 8.5,
    apr: 9.0,
    termMonths: 84,
    points: 1,
    closingCosts: 2500,
    features: ["Flexible use of funds", "Build business credit"],
    restrictions: ["2+ years in business required"],
  },
];

// ============ Calculation Functions ============

export function calculateDTI(applicant: LoanApplicant, proposedPayment: number): { front: number; back: number } {
  const monthlyIncome = applicant.income.totalMonthlyIncome;
  const totalDebt = applicant.liabilities.reduce((sum, l) => sum + l.monthlyPayment, 0);
  
  const frontDTI = (proposedPayment / monthlyIncome) * 100;
  const backDTI = ((totalDebt + proposedPayment) / monthlyIncome) * 100;
  
  return {
    front: Math.round(frontDTI * 100) / 100,
    back: Math.round(backDTI * 100) / 100,
  };
}

export function calculateMonthlyPayment(principal: number, annualRate: number, termMonths: number): number {
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return principal / termMonths;
  
  const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
  return Math.round(payment * 100) / 100;
}

export function calculateMaxLoanAmount(
  monthlyIncome: number,
  maxDTI: number,
  existingDebt: number,
  interestRate: number,
  termMonths: number
): number {
  const maxPayment = (monthlyIncome * (maxDTI / 100)) - existingDebt;
  if (maxPayment <= 0) return 0;
  
  const monthlyRate = interestRate / 100 / 12;
  if (monthlyRate === 0) return maxPayment * termMonths;
  
  const maxLoan = maxPayment * (Math.pow(1 + monthlyRate, termMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, termMonths));
  return Math.round(maxLoan);
}

export function getCreditScoreRange(score: number): CreditProfile["scoreRange"] {
  if (score >= 800) return "excellent";
  if (score >= 740) return "very_good";
  if (score >= 670) return "good";
  if (score >= 580) return "fair";
  return "poor";
}

// ============ Qualification Functions ============

export async function qualifyApplicant(
  applicant: LoanApplicant,
  loanAmount: number,
  propertyValue: number,
  loanPurpose: LoanProduct["purpose"]
): Promise<LoanQualification> {
  const creditScore = applicant.creditProfile?.score || 650;
  const monthlyIncome = applicant.income.totalMonthlyIncome;
  const existingDebt = applicant.liabilities.reduce((sum, l) => sum + l.monthlyPayment, 0);
  const ltv = (loanAmount / propertyValue) * 100;

  // Find qualifying products
  const qualifiedProducts: QualifiedProduct[] = [];
  const disqualificationReasons: string[] = [];

  for (const product of SAMPLE_LOAN_PRODUCTS) {
    if (product.purpose !== loanPurpose && product.purpose !== "purchase") continue;
    
    const reasons: string[] = [];
    
    if (creditScore < product.minCreditScore) {
      reasons.push(`Credit score ${creditScore} below minimum ${product.minCreditScore}`);
    }
    
    const monthlyPayment = calculateMonthlyPayment(loanAmount, product.interestRate, product.termMonths);
    const dti = calculateDTI(applicant, monthlyPayment);
    
    if (dti.back > product.maxDTI) {
      reasons.push(`DTI ${dti.back}% exceeds maximum ${product.maxDTI}%`);
    }
    
    const downPayment = propertyValue - loanAmount;
    const downPaymentPercent = (downPayment / propertyValue) * 100;
    
    if (downPaymentPercent < product.minDownPayment) {
      reasons.push(`Down payment ${downPaymentPercent.toFixed(1)}% below minimum ${product.minDownPayment}%`);
    }
    
    if (reasons.length === 0) {
      const totalCost = (monthlyPayment * product.termMonths) + product.closingCosts;
      
      qualifiedProducts.push({
        productId: product.id,
        lenderName: product.lenderName,
        productName: product.productName,
        loanAmount,
        interestRate: product.interestRate,
        apr: product.apr,
        monthlyPayment,
        totalCost,
        closingCosts: product.closingCosts,
        score: calculateProductScore(product, applicant, dti),
      });
    } else {
      disqualificationReasons.push(`${product.productName}: ${reasons.join(", ")}`);
    }
  }

  // Sort by score
  qualifiedProducts.sort((a, b) => b.score - a.score);

  // Calculate max loan amount based on best available product
  const bestProduct = qualifiedProducts[0];
  const maxDTI = bestProduct ? 43 : 36;
  const maxLoanAmount = calculateMaxLoanAmount(
    monthlyIncome,
    maxDTI,
    existingDebt,
    bestProduct?.interestRate || 7,
    360
  );

  // Generate recommendations
  const recommendations = await generateRecommendations(applicant, qualifiedProducts, disqualificationReasons);

  return {
    applicantId: applicant.id,
    qualificationDate: new Date(),
    isQualified: qualifiedProducts.length > 0,
    maxLoanAmount,
    recommendedLoanAmount: Math.min(loanAmount, maxLoanAmount),
    dti: calculateDTI(applicant, bestProduct?.monthlyPayment || 0),
    ltv,
    qualifiedProducts,
    disqualificationReasons: disqualificationReasons.length > 0 ? disqualificationReasons : undefined,
    recommendations,
    confidenceScore: qualifiedProducts.length > 0 ? 0.85 : 0.6,
  };
}

function calculateProductScore(product: LoanProduct, applicant: LoanApplicant, dti: { front: number; back: number }): number {
  let score = 50;
  
  // Rate score (lower is better)
  score += Math.max(0, 20 - (product.interestRate - 5) * 5);
  
  // DTI headroom
  const dtiHeadroom = product.maxDTI - dti.back;
  score += Math.min(15, dtiHeadroom);
  
  // Credit score match
  const creditScore = applicant.creditProfile?.score || 650;
  const creditBuffer = creditScore - product.minCreditScore;
  score += Math.min(10, creditBuffer / 10);
  
  // Features bonus
  score += product.features.length * 2;
  
  return Math.min(100, Math.max(0, Math.round(score)));
}

async function generateRecommendations(
  applicant: LoanApplicant,
  qualifiedProducts: QualifiedProduct[],
  disqualificationReasons: string[]
): Promise<string[]> {
  const recommendations: string[] = [];
  
  if (qualifiedProducts.length === 0) {
    recommendations.push("Consider improving your credit score before applying");
    recommendations.push("Reduce existing debt to lower your DTI ratio");
    recommendations.push("Save for a larger down payment");
  } else {
    if (qualifiedProducts.length > 1) {
      recommendations.push(`Compare ${qualifiedProducts.length} loan options to find the best fit`);
    }
    
    const creditScore = applicant.creditProfile?.score || 650;
    if (creditScore < 740) {
      recommendations.push("Improving your credit score could qualify you for better rates");
    }
    
    const bestProduct = qualifiedProducts[0];
    if (bestProduct && bestProduct.interestRate > 7) {
      recommendations.push("Consider buying points to lower your interest rate");
    }
  }
  
  return recommendations;
}

// ============ Comparison Functions ============

export function compareLoanProducts(qualifiedProducts: QualifiedProduct[]): LoanComparison | null {
  if (qualifiedProducts.length === 0) return null;
  
  const sorted = [...qualifiedProducts];
  
  const bestOverall = sorted.reduce((best, p) => p.score > best.score ? p : best);
  const lowestRate = sorted.reduce((best, p) => p.interestRate < best.interestRate ? p : best);
  const lowestPayment = sorted.reduce((best, p) => p.monthlyPayment < best.monthlyPayment ? p : best);
  const lowestTotalCost = sorted.reduce((best, p) => p.totalCost < best.totalCost ? p : best);
  
  const analysis = `Based on your profile, we found ${qualifiedProducts.length} qualifying loan options. ` +
    `The best overall match is ${bestOverall.productName} from ${bestOverall.lenderName} with a ${bestOverall.interestRate}% rate. ` +
    `Monthly payment would be $${bestOverall.monthlyPayment.toLocaleString()}.`;
  
  return {
    products: sorted,
    bestOverall,
    lowestRate,
    lowestPayment,
    lowestTotalCost,
    analysis,
  };
}

// ============ Document Preparation ============

export interface RequiredDocument {
  id: string;
  name: string;
  category: "identity" | "income" | "assets" | "property" | "other";
  description: string;
  required: boolean;
  status: "pending" | "uploaded" | "verified" | "rejected";
}

export function getRequiredDocuments(loanType: LoanProduct["loanType"]): RequiredDocument[] {
  const baseDocuments: RequiredDocument[] = [
    { id: "id-1", name: "Government-issued ID", category: "identity", description: "Driver's license or passport", required: true, status: "pending" },
    { id: "id-2", name: "Social Security Card", category: "identity", description: "SSN verification", required: true, status: "pending" },
    { id: "inc-1", name: "Pay Stubs", category: "income", description: "Last 2 months of pay stubs", required: true, status: "pending" },
    { id: "inc-2", name: "W-2 Forms", category: "income", description: "Last 2 years of W-2s", required: true, status: "pending" },
    { id: "inc-3", name: "Tax Returns", category: "income", description: "Last 2 years of federal tax returns", required: true, status: "pending" },
    { id: "asset-1", name: "Bank Statements", category: "assets", description: "Last 2 months of all accounts", required: true, status: "pending" },
    { id: "asset-2", name: "Investment Statements", category: "assets", description: "Retirement and brokerage accounts", required: false, status: "pending" },
  ];
  
  if (loanType === "conventional" || loanType === "fha" || loanType === "va") {
    baseDocuments.push(
      { id: "prop-1", name: "Purchase Agreement", category: "property", description: "Signed purchase contract", required: true, status: "pending" },
      { id: "prop-2", name: "Property Appraisal", category: "property", description: "Will be ordered by lender", required: true, status: "pending" },
      { id: "prop-3", name: "Homeowners Insurance", category: "property", description: "Insurance quote or binder", required: true, status: "pending" }
    );
  }
  
  if (loanType === "va") {
    baseDocuments.push(
      { id: "va-1", name: "Certificate of Eligibility", category: "other", description: "VA COE document", required: true, status: "pending" },
      { id: "va-2", name: "DD-214", category: "other", description: "Military discharge papers", required: true, status: "pending" }
    );
  }
  
  if (loanType === "business") {
    baseDocuments.push(
      { id: "bus-1", name: "Business Tax Returns", category: "income", description: "Last 2 years of business returns", required: true, status: "pending" },
      { id: "bus-2", name: "Business Bank Statements", category: "assets", description: "Last 6 months", required: true, status: "pending" },
      { id: "bus-3", name: "Business License", category: "other", description: "Current business license", required: true, status: "pending" },
      { id: "bus-4", name: "Articles of Incorporation", category: "other", description: "Or operating agreement", required: true, status: "pending" }
    );
  }
  
  return baseDocuments;
}

// ============ Loan Intelligence Manager ============

export class LoanIntelligence {
  private applicants: Map<string, LoanApplicant> = new Map();
  private qualifications: Map<string, LoanQualification> = new Map();
  private products: LoanProduct[] = SAMPLE_LOAN_PRODUCTS;

  async addApplicant(data: Omit<LoanApplicant, "id" | "createdAt" | "updatedAt">): Promise<LoanApplicant> {
    const applicant: LoanApplicant = {
      ...data,
      id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.applicants.set(applicant.id, applicant);
    return applicant;
  }

  getApplicant(applicantId: string): LoanApplicant | undefined {
    return this.applicants.get(applicantId);
  }

  getAllApplicants(): LoanApplicant[] {
    return Array.from(this.applicants.values());
  }

  async qualifyForLoan(
    applicantId: string,
    loanAmount: number,
    propertyValue: number,
    purpose: LoanProduct["purpose"]
  ): Promise<LoanQualification | undefined> {
    const applicant = this.applicants.get(applicantId);
    if (!applicant) return undefined;

    const qualification = await qualifyApplicant(applicant, loanAmount, propertyValue, purpose);
    this.qualifications.set(applicantId, qualification);
    return qualification;
  }

  getQualification(applicantId: string): LoanQualification | undefined {
    return this.qualifications.get(applicantId);
  }

  compareProducts(applicantId: string): LoanComparison | null {
    const qualification = this.qualifications.get(applicantId);
    if (!qualification) return null;

    return compareLoanProducts(qualification.qualifiedProducts);
  }

  getRequiredDocs(loanType: LoanProduct["loanType"]): RequiredDocument[] {
    return getRequiredDocuments(loanType);
  }

  getAvailableProducts(): LoanProduct[] {
    return this.products;
  }

  addProduct(product: LoanProduct): void {
    this.products.push(product);
  }

  getStats(): {
    totalApplicants: number;
    qualifiedApplicants: number;
    avgCreditScore: number;
    avgLoanAmount: number;
  } {
    const applicants = Array.from(this.applicants.values());
    const qualifications = Array.from(this.qualifications.values());
    
    const qualifiedCount = qualifications.filter(q => q.isQualified).length;
    const avgCredit = applicants.length > 0
      ? applicants.reduce((sum, a) => sum + (a.creditProfile?.score || 0), 0) / applicants.length
      : 0;
    const avgLoan = qualifications.length > 0
      ? qualifications.reduce((sum, q) => sum + q.recommendedLoanAmount, 0) / qualifications.length
      : 0;

    return {
      totalApplicants: applicants.length,
      qualifiedApplicants: qualifiedCount,
      avgCreditScore: Math.round(avgCredit),
      avgLoanAmount: Math.round(avgLoan),
    };
  }
}

// Export singleton instance
export const loanIntelligence = new LoanIntelligence();

export default LoanIntelligence;
