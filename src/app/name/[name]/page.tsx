const MOCK_NAME = {
  name: "alex",
  owner: "0xabc...111",
  phone_hash: "0xdef...222",
  merkle_leaf: "0xghi...333",
  registered_at: 1700000000,
  phone_verified: true,
  addresses: {
    ethereum: "0x111...aaa",
    bitcoin: "bc1q...bbb",
    qxv: "0x222...ccc",
    solana: "5x...ddd",
  },
};

export default async function NamePage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>@name Registry</h1>
      <p>Name: <code>@{name}</code></p>
      <p>Stage 0: mock data. Stage 2: real RPC (qxv_getName).</p>
      <h2>Record</h2>
      <table style={{ borderCollapse: "collapse" }}>
        <tbody>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>owner</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NAME.owner}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>phone_hash</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NAME.phone_hash}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>merkle_leaf</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NAME.merkle_leaf}</td></tr>
          <tr><td style={{ border: "1px solid #ccc", padding: 8 }}><b>phone_verified</b></td><td style={{ border: "1px solid #ccc", padding: 8 }}>{MOCK_NAME.phone_verified ? "✅" : "⏳"}</td></tr>
        </tbody>
      </table>
      <h2>Addresses</h2>
      <table style={{ borderCollapse: "collapse" }}>
        <tbody>
          {Object.entries(MOCK_NAME.addresses).map(([chain, addr]) => (
            <tr key={chain}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}><b>{chain}</b></td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{addr}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}><a href="/">← Home</a></p>
    </main>
  );
}
