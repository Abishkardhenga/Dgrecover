import * as bip39 from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";

const mnemonic = "quantum focus system umbrella day staff service animal image critic nerve palm";

// 1. mnemonic → seed
const seed = bip39.mnemonicToSeedSync(mnemonic);

// 2. derive Solana path
const path = "m/44'/501'/0'/0'";
const derivedSeed = derivePath(path, seed.toString("hex")).key;

// 3. create keypair
const keypair = Keypair.fromSeed(derivedSeed);

console.log("Public Key:", keypair.publicKey.toBase58());
console.log("Private Key:", Array.from(keypair.secretKey));
