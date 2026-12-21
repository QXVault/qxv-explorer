# qxv-explorer

Block explorer for **QXV — Quantum X Vault**.

> Stage 0: Next.js 16.5.3 landing page + secure deps (0 vulnerabilities). Stage 2: RPC integration (blocks, tx, @name, NFT, live I1-I8).

## Status

🟡 **Stage 0 (Foundation).** Landing page rendered. RPC integration, real data, additional pages — Stage 2+.

## Stack

- **Next.js 16.5.3** (Turbopack, App Router)
- **React 19.0.4**
- **TypeScript 5.6**
- **npm overrides:** postcss 8.5.28, sharp 0.35.5 (secure transitive deps)

## Security

- `npm audit` — **0 vulnerabilities** (verified via official registry)
- `package.json` has explicit overrides for `postcss` and `sharp` to close transitive CVEs
- `.gitignore`: no `.env`, no secrets, no `node_modules/`, no `.next/`

## Quick start

~~~bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm start
~~~

Note: for npm install from Russia, use the mirror (faster, avoids ECONNRESET):

~~~bash
npm config set registry https://registry.npmmirror.com
~~~

Note: mirror does not support audit API — switch to official for audit:

~~~bash
npm config set registry https://registry.npmjs.org
npm audit --audit-level=high
npm config set registry https://registry.npmmirror.com
~~~

## Pages (planned)

| Route | Purpose | Status |
|-------|---------|--------|
| `/` | Landing (overview) | ✅ Stage 0 |
| `/blocks` | Block list (mock) | ✅ Stage 0 |
| `/tx/[hash]` | Transaction detail (19 fields, mock) | ✅ Stage 0 |
| `/name/[name]` | @name registry lookup (mock) | ✅ Stage 0 |
| `/nft/[id]` | NFT QC-721 with provenance (mock) | ✅ Stage 0 |
| `/formal` | Live I1-I8 status (static) | ✅ Stage 0 |
| `/blocks/[number]` | Block detail (mock) | ✅ Stage 0 |

## Stage 2+ roadmap

- **RPC integration** — qxv_getBlock, qxv_getTransaction, qxv_getName (via `qxv-core` RPC)
- **Blocks** — list with pagination, detail with STARK proof info
- **Transactions** — 19 fields display, PQC sig info, commit-to-future status
- **@name registry** — search by @name, phone hash, multichain addresses
- **NFT** — QC-721 with STARK provenance history
- **Formal** — live status of I1-I8 (from `qxv-formal` CI results)
- **Vitest** — component + page tests
- **Design** — apply QXV brand (colors, logo, typography)

## Docs

- Master document: [qxv-docs](https://github.com/QXVault/qxv-docs)
- Contracts: [qxv-contracts](https://github.com/QXVault/qxv-contracts)
- SDK: [qxv-sdk](https://github.com/QXVault/qxv-sdk)
- Formal: [qxv-formal](https://github.com/QXVault/qxv-formal)

## License

MIT (to be added at testnet stage).


