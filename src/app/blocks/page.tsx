const MOCK_BLOCKS = [
  { number: 100, hash: "0xabc...100", timestamp: 1700000000, txs: 5, finalized: true },
  { number: 99, hash: "0xabc...099", timestamp: 1699999994, txs: 3, finalized: true },
  { number: 98, hash: "0xabc...098", timestamp: 1699999988, txs: 7, finalized: true },
];

export default function BlocksPage() {
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>QXV Blocks</h1>
      <p>Stage 0: mock data. Stage 2: real RPC.</p>
      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>#</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Hash</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Timestamp</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Txs</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Finalized</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_BLOCKS.map((b) => (
            <tr key={b.number}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{b.number}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{b.hash}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{b.timestamp}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{b.txs}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{b.finalized ? "✅" : "⏳"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}>
        <a href="/">← Home</a>
      </p>
    </main>
  );
}
