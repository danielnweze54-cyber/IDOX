export type Vault = {
  id: string;
  title: string;
  sponsor: string;
  contractor: string;
  totalEscrowed: number;
  releasedAmount: number;
  milestoneCount: number;
  approvedCount: number;
  status: "ACTIVE" | "COMPLETED" | "PENDING";
};

export const demoVaults: Vault[] = [
  {
    id: "1",
    title: "Website Development",
    sponsor: "g1sponsor...82a",
    contractor: "g1builder...91c",
    totalEscrowed: 70000000,
    releasedAmount: 30000000,
    milestoneCount: 2,
    approvedCount: 1,
    status: "ACTIVE",
  },
  {
    id: "2",
    title: "Smart Contract Audit",
    sponsor: "g1sponsor...82a",
    contractor: "g1auditor...72b",
    totalEscrowed: 45000000,
    releasedAmount: 0,
    milestoneCount: 3,
    approvedCount: 0,
    status: "PENDING",
  },
];

export const demoMilestones = [
  {
    id: "1",
    vaultId: "1",
    title: "Frontend development",
    allocation: 30000000,
    status: "APPROVED",
    requiredBadge: "frontend_developer",
  },
  {
    id: "2",
    vaultId: "1",
    title: "Final delivery",
    allocation: 40000000,
    status: "PENDING",
    requiredBadge: "frontend_developer",
  },
  {
    id: "1",
    vaultId: "2",
    title: "Initial security review",
    allocation: 15000000,
    status: "PENDING",
    requiredBadge: "security_auditor",
  },
];

export function formatGnot(amount: number) {
  return (amount / 1_000_000).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
}

export const demoBuilder = {
  address: "g1builder...91c",
  handle: "BigDan",
  completedTasks: 8,
  totalEarned: 125000000,
  reputationScore: 86,
};

export const demoCredentials = [
  {
    id: "1",
    name: "Frontend Developer",
    issuer: "IDOX Admin",
    issuedBlock: 12540,
    status: "VERIFIED",
  },
  {
    id: "2",
    name: "Web3 Contributor",
    issuer: "IDOX Admin",
    issuedBlock: 12810,
    status: "VERIFIED",
  },
  {
    id: "3",
    name: "Security Auditor",
    issuer: "Pending issuer",
    issuedBlock: 0,
    status: "PENDING",
  },
];

export const demoGuardrailPolicy = {
  adminAddr: "g1admin...42a",
  agentAddr: "g1agent...73b",
  maxSinglePayout: 25000000,
  dailySpendLimit: 100000000,
  dailySpent: 35000000,
  cooldownBlocks: 20,
  requireBadgeMatch: true,
  paused: false,
};

export const demoDeFiPools = [
  {
    id: "1",
    title: "AI Agent Treasury",
    category: "AI_TREASURY",
    borrower: "g1borrower...52c",
    targetUgnot: 100000000,
    fundedUgnot: 65000000,
    yieldBps: 800,
    repaidUgnot: 0,
    repaid: false,
  },
  {
    id: "2",
    title: "Community Bounty Fund",
    category: "DAO_BOUNTY",
    borrower: "g1dao...81d",
    targetUgnot: 50000000,
    fundedUgnot: 50000000,
    yieldBps: 500,
    repaidUgnot: 52500000,
    repaid: true,
  },
  {
    id: "3",
    title: "DeFi Builder Credit",
    category: "DEFI_CREDIT",
    borrower: "g1builder...91c",
    targetUgnot: 75000000,
    fundedUgnot: 25000000,
    yieldBps: 1000,
    repaidUgnot: 0,
    repaid: false,
  },
];

export const demoAudits = [
  {
    blockHeight: 12840,
    projectID: "1",
    milestoneID: "1",
    action: "APPROVED",
    reason: "Submitted frontend deliverables passed the required checks.",
  },
  {
    blockHeight: 12835,
    projectID: "2",
    milestoneID: "1",
    action: "REJECTED",
    reason: "Security review evidence requires additional verification.",
  },
  {
    blockHeight: 12820,
    projectID: "1",
    milestoneID: "2",
    action: "SUBMITTED",
    reason: "Final delivery proof submitted for agent review.",
  },
  {
    blockHeight: 12810,
    projectID: "2",
    milestoneID: "1",
    action: "CREATED",
    reason: "Initial security review milestone recorded.",
  },
];
