// QXV RPC client (Stage 0: mock implementation).
// Stage 2: real RPC calls via fetch to QXV_CORE_RPC_URL.

export interface Block { number: number; hash: string; timestamp: number; txs: number; finalized: boolean; }
export interface Transaction { hash: string; version: number; from: string; to: string; amount: string; token: string; nonce: number; timestamp: number; sig_scheme: string; }
export interface NameRecord { name: string; owner: string; phone_hash: string; phone_verified: boolean; addresses: Record<string, string>; }
export interface NftRecord { id: number; name: string; creator: string; owner: string; royalty_bps: number; provenance: Array<{ event: string; actor: string; timestamp: number; stark_proof: string }>; }
export interface FormalStatus { id: string; name: string; tool: string; status: "proven" | "model"; note: string; }

const RPC_URL = process.env.NEXT_PUBLIC_QXV_RPC_URL ?? "";

export async function getBlocks(): Promise<Block[]> {
  return [
    { number: 100, hash: "0xabc...100", timestamp: 1700000000, txs: 5, finalized: true },
    { number: 99,  hash: "0xabc...099", timestamp: 1699999994, txs: 3, finalized: true },
    { number: 98,  hash: "0xabc...098", timestamp: 1699999988, txs: 7, finalized: true },
  ];
}

export async function getTransaction(hash: string): Promise<Transaction> {
  return { hash, version: 2, from: "@alice", to: "@bob", amount: "1000000000000000000", token: "QXV", nonce: 42, timestamp: 1700000000, sig_scheme: "Hybrid" };
}

export async function getName(name: string): Promise<NameRecord> {
  return { name, owner: "0xabc...111", phone_hash: "0xdef...222", phone_verified: true, addresses: { ethereum: "0x111...aaa", bitcoin: "bc1q...bbb", qxv: "0x222...ccc" } };
}

export async function getNft(id: number): Promise<NftRecord> {
  return { id, name: "Quantum Sunset #1", creator: "@alex", owner: "@bob", royalty_bps: 500, provenance: [
    { event: "mint", actor: "@alex", timestamp: 1700000000, stark_proof: "0xabc...111" },
    { event: "transfer", actor: "@bob", timestamp: 1700086400, stark_proof: "0xabc...222" },
  ] };
}

export async function getFormalStatus(): Promise<FormalStatus[]> {
  return [
    { id: "I1", name: "Balance preservation", tool: "TLA+", status: "model", note: "model written" },
    { id: "I2", name: "Non-disclosure + single reveal", tool: "Coq", status: "model", note: "skeleton" },
    { id: "I3", name: "Seed unpredictability", tool: "TLA+ + Z3", status: "model", note: "model written" },
    { id: "I4", name: "Policy necessity", tool: "Z3", status: "proven", note: "unsat" },
    { id: "I5", name: "Finalization", tool: "TLA+", status: "model", note: "model written" },
    { id: "I6", name: "Reorg resistance", tool: "TLA+", status: "model", note: "model written" },
    { id: "I7", name: "Concentration detection", tool: "Z3", status: "proven", note: "unsat" },
    { id: "I8", name: "Bribery unprofitability", tool: "Z3", status: "proven", note: "unsat" },
  ];
}

export function rpcUrl(): string {
  return RPC_URL;
}

export interface BlockDetail {
  number: number;
  hash: string;
  parent_hash: string;
  timestamp: number;
  finalized: boolean;
  txs: string[];
  stark_proof: string;
}

export async function getBlock(number: number): Promise<BlockDetail> {
  return {
    number,
    hash: "0xabc...100",
    parent_hash: "0xabc...099",
    timestamp: 1700000000,
    finalized: true,
    txs: ["0xdead", "0xbeef", "0xcafe"],
    stark_proof: "0x...",
  };
}
