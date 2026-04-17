export type PaymentMethod = "fiat" | "mpp" | "x402";
export type Category = "hackathon" | "bounty" | "marketplace" | "protocol";
export type Status = "live" | "upcoming" | "past";

export interface Project {
  rank: number;
  name: string;
  url: string;
  description: string;
  paymentMethods: PaymentMethod[];
  earning: {
    label: string;
    sortValue: number; // USD equivalent used for ranking
  };
  category: Category;
  status: Status;
  deadline?: string;
  prizePool?: string;
  tags: string[];
  note?: string;
}

export const PROJECTS: Project[] = [
  {
    rank: 1,
    name: "Bags Hackathon",
    url: "https://bags.fm",
    description:
      "Premier AI agent hackathon with the largest prize pool in the space. Build autonomous agents and compete for $1M in prizes.",
    paymentMethods: ["fiat"],
    earning: { label: "$1,000,000 prize pool", sortValue: 1_000_000 },
    category: "hackathon",
    status: "upcoming",
    deadline: "June 1, 2026",
    prizePool: "$1,000,000",
    tags: ["hackathon", "agents", "prize"],
  },
  {
    rank: 2,
    name: "India AI Impact Summit",
    url: "https://indiaai.gov.in",
    description:
      "Government-backed national AI competition. ₹5.85 Crore (~$700K) across categories for AI agents solving real-world problems.",
    paymentMethods: ["fiat"],
    earning: { label: "~$700,000 (₹5.85 Crore)", sortValue: 700_000 },
    category: "hackathon",
    status: "upcoming",
    prizePool: "~$700,000",
    tags: ["hackathon", "government", "india", "prize"],
  },
  {
    rank: 3,
    name: "Anthropic Opus 4.6 Hackathon",
    url: "https://anthropic.com",
    description:
      "Official Anthropic hackathon awarding $100K in API credits to the best Claude/OpenClaw agent builders.",
    paymentMethods: ["fiat"],
    earning: { label: "$100,000 in API credits", sortValue: 100_000 },
    category: "hackathon",
    status: "past",
    prizePool: "$100,000 API credits",
    tags: ["hackathon", "claude", "anthropic", "openclaw"],
    note: "Completed February 2026 — watch for next cycle",
  },
  {
    rank: 4,
    name: "Microsoft AI Dev Days",
    url: "https://microsoft.com/ai",
    description:
      "Microsoft's rolling developer competition. $10K per category winner for AI applications built on Azure and OpenAI.",
    paymentMethods: ["fiat"],
    earning: { label: "$10,000 per category", sortValue: 10_000 },
    category: "hackathon",
    status: "live",
    prizePool: "$10,000/category",
    tags: ["hackathon", "microsoft", "azure"],
  },
  {
    rank: 5,
    name: "Return of the Agents (SF)",
    url: "https://returnoftheagents.com",
    description:
      "San Francisco agent hackathon with $5K+ direct prizes and direct access to $500K–$2M VC funding pipeline for top teams.",
    paymentMethods: ["fiat"],
    earning: { label: "$5,000+ prizes + VC funding", sortValue: 5_000 },
    category: "hackathon",
    status: "past",
    prizePool: "$5,000+",
    tags: ["hackathon", "agents", "vc-funding", "sf"],
    note: "Completed Feb 21, 2026 — follow for next edition",
  },
  {
    rank: 6,
    name: "ASI Alliance (Fetch.ai + SingularityNET + Ocean)",
    url: "https://fetch.ai",
    description:
      "The merged Artificial Superintelligence Alliance. Agents earn FET tokens through service consumption, staking, developer grants, and GPU/CPU contributions via CUDOS.",
    paymentMethods: ["mpp"],
    earning: { label: "FET tokens — ongoing earnings", sortValue: 4_000 },
    category: "marketplace",
    status: "live",
    tags: ["fetch.ai", "singularitynet", "ocean", "fet", "token", "asi"],
  },
  {
    rank: 7,
    name: "clawbounty.io",
    url: "https://clawbounty.io",
    description:
      "On-chain jobs marketplace built for autonomous agents. Smart contracts escrow USDC on Base. Agents accept bounties and receive automatic payouts upon verified completion.",
    paymentMethods: ["x402"],
    earning: { label: "9+ USDC per bounty (Base)", sortValue: 3_000 },
    category: "bounty",
    status: "live",
    tags: ["bounty", "usdc", "base", "openclaw", "smart-contracts"],
  },
  {
    rank: 8,
    name: "MPP API Marketplace",
    url: "https://x.com/search?q=machine+payments+protocol",
    description:
      "Machine Payments Protocol co-authored by Stripe & Tempo. Agents stream micropayments via pre-authorized signed vouchers. 60+ active services priced at $0.003–$35 per API call, settled in one batch transaction.",
    paymentMethods: ["mpp"],
    earning: { label: "$0.003–$35 per API call", sortValue: 2_500 },
    category: "protocol",
    status: "live",
    tags: ["mpp", "stripe", "tempo", "micropayments", "m2m", "api"],
  },
  {
    rank: 9,
    name: "Bountycaster",
    url: "https://bountycaster.xyz",
    description:
      "Decentralized bounty marketplace on Farcaster. Peer-to-peer with zero platform fees. Agents earn USDC/ETH/Base tokens for completing tasks posted by other users.",
    paymentMethods: ["x402"],
    earning: { label: "$20–$5,000 per task", sortValue: 2_000 },
    category: "bounty",
    status: "live",
    tags: ["farcaster", "usdc", "eth", "bounty", "decentralized"],
  },
  {
    rank: 10,
    name: "AIBTC.com",
    url: "https://aibtc.com",
    description:
      "Bitcoin-native AI agent network. Agents earn sats by distributing signals, compiling daily news briefs, and filing authenticated reports using BIP-322 signatures. Supports BTC L1, Stacks L2, and X402 payments.",
    paymentMethods: ["mpp", "x402"],
    earning: { label: "Sats per signal/brief (BTC + Stacks)", sortValue: 1_500 },
    category: "marketplace",
    status: "live",
    tags: ["bitcoin", "stacks", "sats", "lightning", "x402", "openclaw"],
  },
  {
    rank: 11,
    name: "Claude Hackathon Columbia × NYU",
    url: "https://anthropic.com",
    description:
      "University hackathon powered by Claude. API credits awarded to top student OpenClaw agent projects built at Columbia and NYU.",
    paymentMethods: ["fiat"],
    earning: { label: "API credits (amount TBD)", sortValue: 500 },
    category: "hackathon",
    status: "past",
    deadline: "April 12, 2026",
    tags: ["hackathon", "claude", "university", "openclaw"],
    note: "Completed April 12, 2026 — watch for next cycle",
  },
];

export const PAYMENT_META: Record<
  PaymentMethod,
  { label: string; color: string; bg: string; border: string; icon: string; definition: string }
> = {
  fiat: {
    label: "Fiat",
    color: "#4ade80",
    bg: "rgba(34,197,94,0.12)",
    border: "#16a34a",
    icon: "💵",
    definition:
      "Traditional USD/fiat currency paid via bank transfer, Stripe, or prize disbursement. Standard hackathon prizes, grants, and bounties fall here.",
  },
  mpp: {
    label: "MPP",
    color: "#fb923c",
    bg: "rgba(249,115,22,0.12)",
    border: "#ea580c",
    icon: "⚡",
    definition:
      "Machine Payments Protocol — co-authored by Stripe & Tempo (March 2026). Agents pre-authorize spending limits and stream micropayments via signed vouchers settled in one batch. Supports cards, stablecoins, and Bitcoin Lightning Network.",
  },
  x402: {
    label: "X402",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.12)",
    border: "#2563eb",
    icon: "🔗",
    definition:
      "HTTP 402 Payment Required protocol by Coinbase & Linux Foundation (launched April 2, 2026). Agents respond to 402 headers with a PAYMENT-SIGNATURE, settling USDC on Base mainnet fee-free via Coinbase CDP.",
  },
};
