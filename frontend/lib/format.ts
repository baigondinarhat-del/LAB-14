import { ethers } from "ethers";

export function shortAddress(address?: string | null) {
  if (!address) return "—";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function bytes32ToString(value: string) {
  try {
    return ethers.decodeBytes32String(value);
  } catch {
    return value;
  }
}

export function parseError(error: unknown) {
  if (typeof error === "object" && error !== null) {
    const anyError = error as { shortMessage?: string; reason?: string; message?: string };
    return anyError.shortMessage || anyError.reason || anyError.message || "Unknown transaction error";
  }
  return "Unknown transaction error";
}
