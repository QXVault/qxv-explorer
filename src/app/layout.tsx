import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QXV Explorer",
  description: "QXV — Quantum X Vault block explorer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
