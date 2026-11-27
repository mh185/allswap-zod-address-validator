'use strict';
const { z } = require('zod');

const MEMO_REQUIRED_CHAINS = new Set(['XRP', 'XLM', 'TON', 'ATOM', 'OSMO', 'TIA', 'INJ', 'SEI', 'EOS', 'HBAR']);

const CHAIN_PATTERNS = {
  EVM: /^0x[a-fA-F0-9]{40}$/,
  ETH: /^0x[a-fA-F0-9]{40}$/,
  ARB: /^0x[a-fA-F0-9]{40}$/,
  OP: /^0x[a-fA-F0-9]{40}$/,
  BASE: /^0x[a-fA-F0-9]{40}$/,
  BSC: /^0x[a-fA-F0-9]{40}$/,
  POLYGON: /^0x[a-fA-F0-9]{40}$/,
  AVAX: /^0x[a-fA-F0-9]{40}$/,
  SOL: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/,
  TRX: /^T[1-9A-HJ-NP-Za-km-z]{33}$/,
  BTC: /^(bc1[a-zA-HJ-NP-Z0-9]{25,89}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/,
  XRP: /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/,
  XLM: /^G[A-Z2-7]{55}$/,
  ATOM: /^cosmos1[a-z0-9]{38}$/,
  OSMO: /^osmo1[a-z0-9]{38}$/,
  TIA: /^celestia1[a-z0-9]{38}$/,
  SUI: /^0x[a-fA-F0-9]{64}$/,
  APT: /^0x[a-fA-F0-9]{64}$/,
  TON: /^(EQ|UQ)[A-Za-z0-9_-]{46}$/
};

const evmAddressSchema = z.string().regex(CHAIN_PATTERNS.EVM, 'Invalid EVM 0x wallet address');
const solanaAddressSchema = z.string().regex(CHAIN_PATTERNS.SOL, 'Invalid Solana Base58 wallet address');
const tronAddressSchema = z.string().regex(CHAIN_PATTERNS.TRX, 'Invalid TRON Base58Check wallet address');
const bitcoinAddressSchema = z.string().regex(CHAIN_PATTERNS.BTC, 'Invalid Bitcoin Bech32/Base58 wallet address');
const cosmosAddressSchema = z.string().regex(/^(cosmos|osmo|celestia|inj|sei)1[a-z0-9]{38}$/, 'Invalid Cosmos Bech32 address');

function createChainAddressSchema(chain) {
  const key = String(chain || '').toUpperCase();
  const pattern = CHAIN_PATTERNS[key];
  if (!pattern) {
    return z.string().min(10, 'Unsupported or invalid chain address');
  }
  return z.string().regex(pattern, 'Invalid ' + key + ' wallet address format');
}

const multichainTransferSchema = z.object({
  chain: z.string().min(2),
  address: z.string().min(10),
  memo: z.string().optional().nullable()
}).superRefine((val, ctx) => {
  const key = val.chain.toUpperCase();
  const pattern = CHAIN_PATTERNS[key];
  if (!pattern) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['chain'], message: 'Unsupported chain: ' + key });
    return;
  }
  if (!pattern.test(val.address.trim())) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['address'], message: 'Invalid address format for chain ' + key });
  }
  if (MEMO_REQUIRED_CHAINS.has(key) && (!val.memo || val.memo.trim().length === 0)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['memo'], message: 'Memo / Destination Tag is required for ' + key + 'settlement' });
  }
});

module.exports = {
  CHAIN_PATTERNS,
  MEMO_REQUIRED_CHAINS,
  evmAddressSchema,
  solanaAddressSchema,
  tronAddressSchema,
  bitcoinAddressSchema,
  cosmosAddressSchema,
  createChainAddressSchema,
  multichainTransferSchema
};
