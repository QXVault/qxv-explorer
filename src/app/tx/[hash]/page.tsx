const MOCK_TX = {
  version: 2,
  from: "@alice",
  to: "@bob",
  amount: "1000000000000000000",
  token: "QXV",
  nonce: 42,
  timestamp: 1700000000,
  sig_scheme: "Hybrid",
  pqc_sig: "0x...",
  classic_sig: "0x...",
  commitment: "0xabc...111",
  merkle_path: ["0x111...", "0x222..."],
  reveal_epoch: 1000,
  policy_hash: "0xdef...222",
  policy_quorum_signatures: ["0xaaa...", "0xbbb..."],
  policy_min_threshold: 3,
  agent_id: "0x...",
  memo: "encrypted",
  stark_proof: "0x...",
  biometric_attestation: "0x...",
};

export default async function TxPage({ params }: { params: Promise<{ hash: string }> }) {
  const { hash } = await params;
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>Transaction</h1>
      <p>Hash: <code>{hash}</code></p>
      <p>Stage 0: mock data. Stage 2: real RPC.</p>
      <h2>19 fields</h2>
      <table style={{ borderCollapse: "collapse" }}>
        <tbody>
          {Object.entries(MOCK_TX).map(([k, v]) => (
            <tr key={k}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}><b>{k}</b></td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>
                {Array.isArray(v) ? v.join(", ") : String(v)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}><a href="/">← Home</a> · <a href="/blocks">Blocks</a> · <a href="/formal">Formal</a></p>
    </main>
  );
}
