export const profile = {
  name: "Darshan Gaikwad",
  handle: "dren712",
  location: "Pune, India",
  email: "darshangaikwad712@gmail.com",
  github: "https://github.com/dren712",
  linkedin: "https://www.linkedin.com/in/darshan-gaikwad-605952191/",
  twitter: "https://x.com/DarshanVG712",
};

// Current roles supplied by Darshan. Company names intentionally remain private.
export const roles = [
  {
    title: "Protocol Lead",
    company: "Stealth startup",
    focus: "Web3 · Zero-knowledge · Cryptography",
    description: "Working at the protocol layer, where trust assumptions, cryptographic primitives, and system design meet.",
    symbol: "protocol",
  },
  {
    title: "Tech Lead",
    company: "Early-stage venture",
    focus: "Software for chartered accountants",
    description: "Shaping the technical direction of a pre-idea-stage venture exploring software for chartered accountants.",
    symbol: "product",
  },
] as const;

// Descriptions and capability boundaries checked against each public README.
export const projects = [
  {
    id: "provn",
    number: "01",
    name: "PROVN",
    category: "Cryptographic provenance",
    description: "A verifiable record of what builders and agents do. Signed evidence, permanent storage, and proof commitments on Solana.",
    stack: ["Solana", "Ed25519", "Arweave", "Next.js"],
    repo: "https://github.com/dren712/pow-logger",
    demo: "https://provn-sol.vercel.app",
    demoLabel: "Explore app",
  },
  {
    id: "sentinel",
    number: "02",
    name: "Sentinel Finance",
    category: "On-chain risk controls",
    description: "Policy boundaries for autonomous finance. A Solana prototype for vault invariants, quarantine, and emergency asset containment—not DEX execution.",
    stack: ["Rust", "Anchor", "Pyth", "TypeScript"],
    repo: "https://github.com/dren712/sentinel",
    demo: "https://github.com/dren712/sentinel/blob/main/docs/TECHNICAL.md",
    demoLabel: "Read architecture",
  },
  {
    id: "forge",
    number: "03",
    name: "FORGE",
    category: "Autonomous agent engineering",
    description: "An agent evolution engine that turns tool failures into persistent playbooks, then evaluates architectural changes through Pareto acceptance gates.",
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
    repo: "https://github.com/dren712/forge",
    demo: "https://forge-agentd.vercel.app/",
    demoLabel: "Explore app",
  },
  {
    id: "shiftproof",
    number: "04",
    name: "Shiftproof",
    category: "Solana mobile · Payments",
    description: "From a shift worked to a signed invoice. A native Android app with wallet signatures, a browser verifier, and Solana Pay payment requests.",
    stack: ["Kotlin", "Compose", "Solana Pay", "CoinGecko"],
    repo: "https://github.com/dren712/shiftproof",
    demo: "https://shiftproof-long-tail.vercel.app",
    demoLabel: "Try the verifier",
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];

export const experiments = [
  {
    name: "Tipoff",
    type: "On-chain game",
    description: "An insider-trading deduction game built around MagicBlock private rollups.",
    href: "https://github.com/dren712/tipoff",
  },
  {
    name: "Exit Print",
    type: "Data research",
    description: "A 300-coin survey comparing indicative Jupiter exit quotes with CoinGecko marks.",
    href: "https://github.com/dren712/exit-print",
  },
  {
    name: "Verifiable Quantum Compilation",
    type: "Research tooling",
    description: "Pipelines and circuit generators for Google's quantum compilation competition.",
    href: "https://github.com/dren712/kaggle-vqcc",
  },
] as const;

export const toolkit = ["Solana", "Rust", "Anchor", "TypeScript", "Next.js", "Python", "Kotlin", "PostgreSQL", "Docker", "Linux"];
