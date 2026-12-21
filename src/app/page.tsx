export default function Home() {
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>QXV Explorer</h1>
      <p>Quantum X Vault — block explorer (Stage 0)</p>
      <ul>
        <li><a href="/blocks">Blocks</a></li>
        <li><a href="/tx/0xabc">Sample transaction</a></li>
        <li><a href="/formal">Formal I1–I8 status</a></li>
        <li>@name registry — coming soon</li>
        <li>NFT — coming soon</li>
      </ul>
    </main>
  );
}
