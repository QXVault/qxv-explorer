import { describe, it, expect } from "vitest";
import { getBlocks, getTransaction, getName, getNft, getFormalStatus, rpcUrl } from "../src/lib/rpc";

describe("rpc", () => {
  it("getBlocks returns 3 blocks", async () => {
    const blocks = await getBlocks();
    expect(blocks.length).toBe(3);
    expect(blocks[0].finalized).toBe(true);
  });

  it("getTransaction echoes hash", async () => {
    const tx = await getTransaction("0xdead");
    expect(tx.hash).toBe("0xdead");
    expect(tx.version).toBe(2);
  });

  it("getName echoes name", async () => {
    const n = await getName("alex");
    expect(n.name).toBe("alex");
    expect(n.phone_verified).toBe(true);
    expect(Object.keys(n.addresses).length).toBeGreaterThan(0);
  });

  it("getNft echoes id with provenance", async () => {
    const n = await getNft(7);
    expect(n.id).toBe(7);
    expect(n.provenance.length).toBeGreaterThanOrEqual(1);
  });

  it("getFormalStatus has 8 invariants, 3 proven", async () => {
    const inv = await getFormalStatus();
    expect(inv.length).toBe(8);
    expect(inv.filter((i) => i.status === "proven").length).toBe(3);
  });

  it("rpcUrl returns string", () => {
    expect(typeof rpcUrl()).toBe("string");
  });
});

import { getBlock } from "../src/lib/rpc";

describe("getBlock", () => {
  it("returns block detail with txs", async () => {
    const b = await getBlock(100);
    expect(b.number).toBe(100);
    expect(b.finalized).toBe(true);
    expect(b.txs.length).toBeGreaterThan(0);
  });
});
