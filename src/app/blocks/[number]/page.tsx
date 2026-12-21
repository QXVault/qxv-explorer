const MOCK_BLOCK = {
  number: 100,
  hash: "0xabc...100",
  parent_hash: "0xabc...099",
  timestamp: 1700000000,
  finalized: true,
  txs: ["0xdead", "0xbeef", "0xcafe"],
  stark_proof: "0x...",
  state_root: "0x...",
};

export default async function BlockPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>Block #{number}</h1>
      <p>Stage 0: mock data. Stage 2: real RPC (qxv_getBlock).</p>
      <table style={{ borderCollapse: "collapse" }}>
        <tbody>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>hash</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_BLOCK.hash}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>parent_hash</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_BLOCK.parent_hash}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>timestamp</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_BLOCK.timestamp}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>finalized</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_BLOCK.finalized ? "✅" : "⏳"}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>txs</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_BLOCK.txs.join(", ")}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>stark_proof</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_BLOCK.stark_proof}</td></tr>
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}><a href="/blocks">← Blocks</a> · <a href="/">Home</a></p>
    </main>
  );
}
