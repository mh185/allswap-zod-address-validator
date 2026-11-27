# allswap-zod-address-validator — Multi-Chain Wallet Address & Memo Validation Schemas for Zod

`allswap-zod-address-validator` provides ready-to-use, deterministic [Zod](https://zod.dev/) schemas (`evmAddressSchema`, `solanaAddressSchema`, `tronAddressSchema`, `bitcoinAddressSchema`, `cosmosAddressSchema`, `createChainAddressSchema`, and `multichainTransferSchema`) for validating cross-chain cryptocurrency wallet addresses and mandatory Memo / Destination Tag parameters across 46+ EVM and non-EVM blockchain networks.

Built and maintained by the engineering team behind **[AllSwap](https://allswap.io/)** and the interactive **[AllSwap 46-Chain Address Validator](https://allswap.io/tools/address-validator)**, this library enables TypeScript backend services, tRPC routers, Next.js Server Actions, and React Hook Form workflows to enforce strict pre-settlement address and Memo verification before dispatching cross-chain swaps or exchange withdrawals.

---

## Key Features

- **46-Chain Address Format Verification**: Composable `z.string().regex(...)` and `superRefine` schemas covering Ethereum & EVM Layer-2s (`0x`), Solana (`Base58`), TRON (`T`-prefix Base58Check), Bitcoin (`bc1` Bech32 / legacy Base58), XRP Ledger (`r`-prefix), Stellar (`G`-prefix), Cosmos SDK (`cosmos1`, `osmo1`, `celestia1`, `inj1`, `sei1`), Sui (`0x` 32-byte), Aptos (`0x` 32-byte), and TON (`EQ`/`UQ`).
- **Automatic Memo & Destination Tag Enforcement**: `multichainTransferSchema` uses Zod's `.superRefine()` to automatically enforce non-empty `memo` / Destination Tag values whenever the target network (`XRP`, `XLM`, `TON`, `ATOM`, `OSMO`, `TIA`, `INJ`, `SEI`, `EOS`, `HBAR`) requires a routing tag for custodial deposits.
- **Compatible with Zod v3 & Zod v4**: Declares `peerDependencies: { "zod": "^3.0.0 || ^4.0.0" }` with full TypeScript `.d.ts` type definitions.

---

## Installation

```bash
npm install allswap-zod-address-validator zod
```

---

## Quick Start

```typescript
import {
  evmAddressSchema,
  solanaAddressSchema,
  multichainTransferSchema
} from 'allswap-zod-address-validator';

// 1. Validate individual chain addresses
evmAddressSchema.parse('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
solanaAddressSchema.parse('HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH');

// 2. Validate cross-chain transfer payloads with mandatory Memo enforcement
const xrpSettlement = multichainTransferSchema.safeParse({
  chain: 'XRP',
  address: 'rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh',
  memo: '104928571'
});
```

---

## Official AllSwap Ecosystem Links

- **AllSwap Cross-Chain DEX & Bridge Aggregator**: [https://allswap.io/](https://allswap.io/)
- **AllSwap 46-Chain Interactive Address & Memo Validator**: [https://allswap.io/tools/address-validator](https://allswap.io/tools/address-validator)
- **AllSwap Instant Cross-Chain Exchange Swap**: [https://allswap.io/exchange-swap](https://allswap.io/exchange-swap)
- **AllSwap Non-Custodial Cross-Chain Bridge**: [https://allswap.io/bridge](https://allswap.io/bridge)
- **AllSwap Official X (Twitter)**: [https://x.com/allswapio](https://x.com/allswapio)

## License

MIT License — Copyright (c) 2026 AllSwap Team.
