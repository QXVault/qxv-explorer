const INVARIANTS = [
  { id: "I1", name: "Balance preservation", tool: "TLA+", status: "model", note: "model written" },
  { id: "I2", name: "Non-disclosure + single reveal", tool: "Coq", status: "model", note: "skeleton" },
  { id: "I3", name: "Seed unpredictability", tool: "TLA+ + Z3", status: "model", note: "model written" },
  { id: "I4", name: "Policy necessity", tool: "Z3", status: "proven", note: "unsat" },
  { id: "I5", name: "Finalization", tool: "TLA+", status: "model", note: "model written" },
  { id: "I6", name: "Reorg resistance", tool: "TLA+", status: "model", note: "model written" },
  { id: "I7", name: "Concentration detection", tool: "Z3", status: "proven", note: "unsat" },
  { id: "I8", name: "Bribery unprofitability", tool: "Z3", status: "proven", note: "unsat" },
];

export default function FormalPage() {
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>QXV Formal Verification — I1-I8</h1>
      <p>Stage 0: static status from qxv-formal. Stage 2: live CI status.</p>
      <table style={{ borderCollapse: "collapse", marginTop: 20 }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>#</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Invariant</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Tool</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Status</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Note</th>
          </tr>
        </thead>
        <tbody>
          {INVARIANTS.map((i) => (
            <tr key={i.id}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}><b>{i.id}</b></td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{i.name}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{i.tool}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>
                {i.status === "proven" ? "✅ proven" : "🟡 model"}
              </td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{i.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}><a href="/">← Home</a> · <a href="/blocks">Blocks</a></p>
    </main>
  );
}
