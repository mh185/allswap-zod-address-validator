import { z } from 'zod';
export declare const CHAIN_PATTERNS: Record<string, RegExp>;
export declare const MEMO_REQUIRED_CHAINS: Set<string>;
export declare const evmAddressSchema: z.ZodString;
export declare const solanaAddressSchema: z.ZodString;
export declare const tronAddressSchema: z.ZodString;
export declare const bitcoinAddressSchema: z.ZodString;
export declare const cosmosAddressSchema: z.ZodString;
export declare function createChainAddressSchema(chain: string): z.ZodString;
export declare const multichainTransferSchema: z.ZodEffects<z.ZodObject<{
  chain: z.ZodString;
  address: z.ZodString;
  memo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}>>;
