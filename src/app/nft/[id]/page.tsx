const MOCK_NFT = {
  id: 1,
  name: "Quantum Sunset #1",
  creator: "@alex",
  owner: "@bob",
  royalty_bps: 500,
  provenance: [
    { event: "mint", actor: "@alex", timestamp: 1700000000, stark_proof: "0xabc...111" },
    { event: "transfer", actor: "@bob", timestamp: 1700086400, stark_proof: "0xabc...222" },
  ],
};

export default async function NftPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>NFT #{id}</h1>
      <p>Stage 0: mock data. Stage 2: real RPC (qxv_getNFT + provenance).</p>
      <h2>NFT</h2>
      <table style={{ borderCollapse: "collapse" }}>
        <tbody>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>name</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NFT.name}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>creator</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NFT.creator}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>owner</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NFT.owner}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>royalty</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NFT.royalty_bps / 100}%</td></tr>
        </tbody>
      </table>
      <h2>Provenance (STARK)</h2>
      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Event</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Actor</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Timestamp</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>STARK proof</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_NFT.provenance.map((p, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{p.event}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{p.actor}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{p.timestamp}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{p.stark_proof}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}><a href="/">← Home</a></p>
    </main>
  );
}
