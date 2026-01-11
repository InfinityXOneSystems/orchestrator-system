# Business & Personal Loan Intelligence System

## Technical Documentation & Implementation Guide

---

## Overview

The Infinity X AI Loan Intelligence System provides comprehensive loan qualification analysis, rate comparison, and approval workflow automation. The system serves both business and personal loan applications, delivering instant pre-qualification decisions and guiding applicants through the complete funding process.

---

## System Architecture

### Core Components

The Loan Intelligence System consists of four primary modules designed to streamline the lending process from initial application to funding.

**Applicant Profile Engine**: Collects and validates applicant information including employment, income, assets, and liabilities. The engine maintains a secure profile that can be reused across multiple loan applications.

**Credit Analysis Module**: Integrates with credit bureaus to retrieve credit reports and scores. Provides detailed analysis of credit factors affecting loan eligibility and recommendations for improvement.

**Qualification Engine**: Evaluates applicants against lender requirements using configurable rule sets. Supports multiple loan types with distinct qualification criteria.

**Rate Comparison Engine**: Aggregates rates from multiple lenders and provides real-time comparison based on applicant profile. Includes total cost analysis and monthly payment calculations.

### Data Flow Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Application   │────▶│  Profile Engine │────▶│ Credit Analysis │
│      Form       │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └────────┬────────┘
                                                         │
                                                         ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Document Prep  │◀────│  Qualification  │◀────│ Rate Comparison │
│                 │     │     Engine      │     │                 │
└────────┬────────┘     └────────┬────────┘     └─────────────────┘
         │                       │
         ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│    Submission   │     │   Approval      │
│    Workflow     │     │   Tracking      │
└─────────────────┘     └─────────────────┘
```

---

## Applicant Data Model

### Personal Information

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| firstName | string | Legal first name | Yes |
| lastName | string | Legal last name | Yes |
| email | string | Email address | Yes |
| phone | string | Phone number | Yes |
| ssn | string | Social Security Number (encrypted) | Yes |
| dateOfBirth | date | Date of birth | Yes |
| address | object | Current residence | Yes |
| previousAddresses | array | Addresses for past 2 years | Conditional |

### Employment Information

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| status | enum | employed, self-employed, retired, unemployed | Yes |
| employer | string | Employer name | Conditional |
| jobTitle | string | Current position | Conditional |
| yearsAtJob | number | Years at current employer | Conditional |
| yearsInIndustry | number | Total industry experience | No |
| monthlyIncome | number | Gross monthly income | Yes |
| employerAddress | object | Employer address | Conditional |
| employerPhone | string | Employer phone | Conditional |

### Income Details

| Field | Type | Description |
|-------|------|-------------|
| primaryIncome | number | Base salary/wages |
| secondaryIncome | number | Part-time or side income |
| bonusIncome | number | Average bonus income |
| commissionIncome | number | Commission earnings |
| rentalIncome | number | Rental property income |
| investmentIncome | number | Dividends, interest |
| retirementIncome | number | Pension, Social Security |
| otherIncome | number | Other documented income |
| totalMonthlyIncome | number | Sum of all income sources |
| totalAnnualIncome | number | Annual income total |

### Assets

| Field | Type | Description |
|-------|------|-------------|
| type | enum | checking, savings, investment, retirement, real_estate, vehicle, other |
| institution | string | Financial institution name |
| accountNumber | string | Account number (masked) |
| value | number | Current value |
| isLiquid | boolean | Whether asset is liquid |

### Liabilities

| Field | Type | Description |
|-------|------|-------------|
| type | enum | mortgage, auto_loan, student_loan, credit_card, personal_loan, other |
| creditor | string | Creditor name |
| accountNumber | string | Account number |
| balance | number | Current balance |
| monthlyPayment | number | Monthly payment amount |
| interestRate | number | Current interest rate |
| remainingMonths | number | Remaining term |

### Credit Profile

| Field | Type | Description |
|-------|------|-------------|
| score | number | Credit score (300-850) |
| scoreRange | enum | poor, fair, good, very_good, excellent |
| reportDate | date | Date of credit pull |
| accounts | number | Total credit accounts |
| utilization | number | Credit utilization percentage |
| paymentHistory | number | On-time payment percentage |
| derogatoriesCount | number | Negative items count |
| inquiriesLast6Months | number | Recent hard inquiries |
| oldestAccountAge | number | Age of oldest account (months) |

---

## Loan Products

### Supported Loan Types

The system supports qualification for multiple loan types, each with distinct criteria and use cases.

**Conventional Mortgages**: Standard home loans not backed by government agencies. Typically require higher credit scores but offer competitive rates and flexible terms.

**FHA Loans**: Government-backed loans with lower down payment and credit requirements. Ideal for first-time homebuyers or those with limited savings.

**VA Loans**: Exclusive to veterans and active military. Offer zero down payment and no private mortgage insurance requirements.

**USDA Loans**: Rural development loans with zero down payment for eligible properties and income levels.

**Jumbo Loans**: For loan amounts exceeding conforming limits. Require stronger credit profiles and larger down payments.

**Personal Loans**: Unsecured loans for various purposes. Based primarily on creditworthiness and income.

**Business Loans**: Financing for business purposes including term loans, lines of credit, and SBA loans.

### Product Comparison Matrix

| Product | Min Credit | Max DTI | Min Down | Rate Range | Term |
|---------|-----------|---------|----------|------------|------|
| Conventional 30-Year | 620 | 43% | 3% | 6.5-7.5% | 360 mo |
| Conventional 15-Year | 620 | 43% | 3% | 5.75-6.75% | 180 mo |
| FHA 30-Year | 580 | 50% | 3.5% | 6.0-7.0% | 360 mo |
| VA 30-Year | 580 | 41% | 0% | 5.75-6.75% | 360 mo |
| USDA 30-Year | 640 | 41% | 0% | 6.0-7.0% | 360 mo |
| Jumbo 30-Year | 700 | 38% | 20% | 6.75-7.75% | 360 mo |
| Personal Loan | 640 | 50% | N/A | 8-20% | 12-84 mo |
| Business Term | 650 | 45% | 10% | 7-15% | 12-120 mo |

---

## Qualification Engine

### DTI Calculation

Debt-to-Income (DTI) ratio is a critical qualification metric calculated as follows.

**Front-End DTI (Housing Ratio)**

```
Front-End DTI = (Proposed Housing Payment / Gross Monthly Income) × 100
```

Housing payment includes:
- Principal and interest
- Property taxes
- Homeowners insurance
- HOA fees (if applicable)
- Mortgage insurance (if applicable)

**Back-End DTI (Total Debt Ratio)**

```
Back-End DTI = (Total Monthly Debt Payments / Gross Monthly Income) × 100
```

Total debt includes:
- Proposed housing payment
- Auto loans
- Student loans
- Credit card minimum payments
- Personal loans
- Child support/alimony
- Other recurring obligations

### Credit Score Ranges

| Score | Range | Qualification Impact |
|-------|-------|---------------------|
| 800-850 | Excellent | Best rates, all products available |
| 740-799 | Very Good | Excellent rates, most products available |
| 670-739 | Good | Competitive rates, standard products |
| 580-669 | Fair | Limited options, higher rates |
| 300-579 | Poor | Very limited options, may require co-signer |

### Qualification Logic

The qualification engine evaluates applicants using a multi-step process.

**Step 1: Credit Score Check**

Compare applicant credit score against product minimum requirements. Applicants below the threshold are disqualified from that product.

**Step 2: DTI Calculation**

Calculate front-end and back-end DTI using proposed loan terms. Compare against product maximum DTI limits.

**Step 3: Down Payment Verification**

Verify applicant has sufficient funds for required down payment plus closing costs. Assets must be documented and verified.

**Step 4: Employment Verification**

Confirm stable employment history meeting product requirements. Self-employed applicants require additional documentation.

**Step 5: Property Eligibility**

For real estate loans, verify property type and condition meet program requirements.

**Step 6: Final Decision**

Generate qualification decision with approved loan amount, rate, and terms.

---

## Rate Comparison

### Comparison Methodology

The rate comparison engine evaluates multiple lenders simultaneously to find the best options for each applicant.

**Data Points Compared**

| Metric | Description | Weight |
|--------|-------------|--------|
| Interest Rate | Stated interest rate | 30% |
| APR | Annual Percentage Rate (includes fees) | 25% |
| Monthly Payment | Principal and interest payment | 20% |
| Total Cost | Total payments over loan term | 15% |
| Closing Costs | Upfront fees and costs | 10% |

**Score Calculation**

Each product receives a match score (0-100) based on:

- Rate competitiveness relative to market
- DTI headroom (how much buffer exists)
- Credit score buffer above minimum
- Feature alignment with applicant needs
- Lender reputation and service quality

### Sample Comparison Output

For a $300,000 loan with 20% down and 740 credit score:

| Lender | Product | Rate | APR | Payment | Total Cost | Score |
|--------|---------|------|-----|---------|------------|-------|
| First National | 30-Year Fixed | 6.75% | 7.02% | $1,556 | $560,160 | 92 |
| Community CU | 30-Year Fixed | 6.875% | 7.10% | $1,576 | $567,360 | 88 |
| Premier Mortgage | 30-Year Fixed | 6.625% | 7.15% | $1,536 | $553,000 | 85 |
| Online Lender | 30-Year Fixed | 6.50% | 7.25% | $1,516 | $545,760 | 82 |

---

## Document Requirements

### Standard Documents

All loan applications require the following documentation.

**Identity Verification**
- Government-issued photo ID (driver's license or passport)
- Social Security card or W-2 showing SSN

**Income Documentation**
- Last 2 months of pay stubs
- Last 2 years of W-2 forms
- Last 2 years of federal tax returns (all pages)

**Asset Documentation**
- Last 2 months of bank statements (all pages)
- Investment account statements
- Retirement account statements

### Additional Documents by Loan Type

**Self-Employed Applicants**
- Business tax returns (2 years)
- Profit and loss statement (YTD)
- Business bank statements (6 months)
- Business license

**VA Loans**
- Certificate of Eligibility (COE)
- DD-214 (discharge papers)

**FHA Loans**
- Gift letter (if using gift funds)
- Explanation letters for credit issues

**Business Loans**
- Business plan
- Financial projections
- Articles of incorporation
- Business debt schedule

### Document Status Tracking

| Status | Description |
|--------|-------------|
| pending | Document not yet uploaded |
| uploaded | Document received, awaiting review |
| verified | Document reviewed and accepted |
| rejected | Document rejected, resubmission required |
| expired | Document older than acceptable timeframe |

---

## Approval Workflow

### Workflow States

The loan approval process follows a defined state machine.

```
Application → Pre-Qualification → Document Collection → 
Underwriting → Conditional Approval → Final Approval → 
Closing → Funded
```

**State Descriptions**

| State | Description | Typical Duration |
|-------|-------------|------------------|
| Application | Initial application submitted | Immediate |
| Pre-Qualification | Automated qualification check | 1-5 minutes |
| Document Collection | Gathering required documents | 1-7 days |
| Underwriting | Detailed review by underwriter | 3-10 days |
| Conditional Approval | Approved with conditions | 1-3 days |
| Final Approval | All conditions satisfied | 1-2 days |
| Closing | Documents signed | 1 day |
| Funded | Loan disbursed | 1-3 days |

### Condition Management

Conditional approvals may include requirements such as:

- Additional income documentation
- Explanation letters for credit inquiries
- Verification of employment
- Proof of insurance
- Appraisal completion
- Title clearance

Each condition is tracked with:
- Description
- Due date
- Status (pending, submitted, cleared)
- Assigned party (borrower, lender, third-party)

---

## API Reference

### Applicant Endpoints

**Create Applicant**

```typescript
loans.createApplicant.mutate({
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  phone: "555-123-4567",
  employment: {
    status: "employed",
    employer: "Tech Corp",
    jobTitle: "Software Engineer",
    yearsAtJob: 5,
    monthlyIncome: 12000
  },
  income: {
    primaryIncome: 12000,
    bonusIncome: 2000,
    totalMonthlyIncome: 14000,
    totalAnnualIncome: 168000
  },
  assets: [
    { type: "checking", institution: "Bank of America", value: 25000, isLiquid: true },
    { type: "savings", institution: "Bank of America", value: 75000, isLiquid: true },
    { type: "retirement", institution: "Fidelity", value: 150000, isLiquid: false }
  ],
  liabilities: [
    { type: "auto_loan", creditor: "Toyota Financial", balance: 15000, monthlyPayment: 350 },
    { type: "student_loan", creditor: "Navient", balance: 45000, monthlyPayment: 450 }
  ]
})
```

**Get Qualification**

```typescript
loans.qualify.query({
  applicantId: "app-123",
  loanAmount: 400000,
  propertyValue: 500000,
  purpose: "purchase"
})
```

**Compare Rates**

```typescript
loans.compareRates.query({
  applicantId: "app-123",
  loanAmount: 400000,
  loanType: "conventional"
})
```

### Document Endpoints

**Get Required Documents**

```typescript
loans.getRequiredDocuments.query({
  loanType: "conventional"
})
```

**Upload Document**

```typescript
loans.uploadDocument.mutate({
  applicationId: "loan-123",
  documentType: "pay_stub",
  fileUrl: "https://storage.example.com/docs/paystub.pdf"
})
```

### Application Endpoints

**Create Application**

```typescript
loans.createApplication.mutate({
  applicantId: "app-123",
  productId: "conv-30-standard",
  loanAmount: 400000,
  propertyAddress: "123 Main St, Austin, TX 78701"
})
```

**Get Application Status**

```typescript
loans.getApplicationStatus.query({
  applicationId: "loan-123"
})
```

---

## Calculations Reference

### Monthly Payment Formula

```
M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
M = Monthly payment
P = Principal (loan amount)
r = Monthly interest rate (annual rate / 12)
n = Number of payments (term in months)
```

### Maximum Loan Amount

```
Max Payment = (Monthly Income × Max DTI%) - Existing Debt
Max Loan = Max Payment × [(1+r)^n - 1] / [r(1+r)^n]
```

### Loan-to-Value (LTV)

```
LTV = (Loan Amount / Property Value) × 100
```

### Combined Loan-to-Value (CLTV)

```
CLTV = (All Loans / Property Value) × 100
```

---

## Best Practices

### Application Optimization

Improve approval chances by:

- Paying down credit card balances before applying
- Avoiding new credit inquiries
- Documenting all income sources
- Maintaining stable employment
- Saving for larger down payment

### Rate Optimization

Get the best rates by:

- Improving credit score above 740
- Comparing multiple lenders
- Considering points for rate reduction
- Timing application with market conditions
- Negotiating closing costs

### Document Preparation

Streamline the process by:

- Gathering documents before applying
- Ensuring all pages are included
- Providing clear, legible copies
- Responding promptly to requests
- Keeping copies of everything submitted

---

## Appendix: Lender Integration

### Supported Lenders

The system integrates with the following lender categories.

**National Banks**
- Wells Fargo
- Bank of America
- Chase
- US Bank

**Credit Unions**
- Navy Federal
- Pentagon Federal
- Local credit unions

**Online Lenders**
- Rocket Mortgage
- Better.com
- LoanDepot
- SoFi

**Specialty Lenders**
- VA specialists
- FHA specialists
- Jumbo specialists
- Investment property lenders

### Integration Methods

| Method | Description | Use Case |
|--------|-------------|----------|
| API | Direct API integration | Real-time rates |
| Webhook | Event-driven updates | Status changes |
| File Transfer | Batch file exchange | Document submission |
| Portal | Lender portal access | Manual fallback |

---

**Document Version**: 1.0

**Last Updated**: January 2026

**© 2026 Infinity X AI. All Rights Reserved.**
