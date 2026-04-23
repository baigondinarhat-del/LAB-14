"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserProvider, Contract, ethers } from "ethers";
import { ballotAbi } from "@/lib/ballotAbi";
import { bytes32ToString, parseError } from "@/lib/format";

declare global {
  interface Window {
    ethereum?: any;
  }
}

type Proposal = {
  index: number;
  name: string;
  voteCount: number;
};

type VoterInfo = {
  weight: number;
  voted: boolean;
  delegate: string;
  vote: number;
};

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as string;
const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID || 97);

export function useBallot() {
  const [account, setAccount] = useState<string>("");
  const [chairperson, setChairperson] = useState<string>("");
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [winner, setWinner] = useState<string>("—");
  const [voterInfo, setVoterInfo] = useState<VoterInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [networkOk, setNetworkOk] = useState(false);

  const providerReady = typeof window !== "undefined" && !!window.ethereum;

  const readProvider = useMemo(() => {
    if (!providerReady) return null;
    return new BrowserProvider(window.ethereum);
  }, [providerReady]);

  const getReadContract = useCallback(async () => {
    if (!readProvider) throw new Error("MetaMask is not available");
    return new Contract(CONTRACT_ADDRESS, ballotAbi, readProvider);
  }, [readProvider]);

  const getWriteContract = useCallback(async () => {
    if (!readProvider) throw new Error("MetaMask is not available");
    const signer = await readProvider.getSigner();
    return new Contract(CONTRACT_ADDRESS, ballotAbi, signer);
  }, [readProvider]);

  const refresh = useCallback(async (address?: string) => {
    if (!CONTRACT_ADDRESS || !readProvider) return;
    try {
      const contract = await getReadContract();
      const currentChairperson: string = await contract.chairperson();
      const allProposals = await contract.getProposals();
      const winningBytes = await contract.winnerName();
      const network = await readProvider.getNetwork();

      setChairperson(currentChairperson);
      setWinner(bytes32ToString(winningBytes));
      setProposals(
        allProposals.map((item: { name: string; voteCount: bigint }, index: number) => ({
          index,
          name: bytes32ToString(item.name),
          voteCount: Number(item.voteCount),
        }))
      );
      setNetworkOk(Number(network.chainId) === CHAIN_ID);

      const targetAddress = address || account;
      if (targetAddress && ethers.isAddress(targetAddress)) {
        const voter = await contract.getVoter(targetAddress);
        setVoterInfo({
          weight: Number(voter.weight),
          voted: voter.voted,
          delegate: voter.delegate,
          vote: Number(voter.vote),
        });
      }
    } catch (error) {
      setStatus({ type: "error", message: parseError(error) });
    }
  }, [CONTRACT_ADDRESS, readProvider, getReadContract, account]);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      setStatus({ type: "error", message: "MetaMask не найден. Установите расширение браузера." });
      return;
    }

    try {
      setLoading(true);
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      const selected = accounts[0];
      setAccount(selected);
      await refresh(selected);
      setStatus({ type: "success", message: "Кошелек подключен." });
    } catch (error) {
      setStatus({ type: "error", message: parseError(error) });
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  const switchToBscTestnet = useCallback(async () => {
    if (!window.ethereum) return;

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${CHAIN_ID.toString(16)}` }],
      });
      await refresh();
    } catch (switchError: any) {
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: `0x${CHAIN_ID.toString(16)}`,
              chainName: "BNB Smart Chain Testnet",
              nativeCurrency: {
                name: "tBNB",
                symbol: "tBNB",
                decimals: 18,
              },
              rpcUrls: ["https://data-seed-prebsc-1-s1.bnbchain.org:8545"],
              blockExplorerUrls: ["https://testnet.bscscan.com"],
            },
          ],
        });
      } else {
        setStatus({ type: "error", message: parseError(switchError) });
      }
    }
  }, [CHAIN_ID, refresh]);

  const execute = useCallback(async (action: () => Promise<any>, successMessage: string) => {
    try {
      setLoading(true);
      setStatus(null);
      const tx = await action();
      await tx.wait();
      await refresh();
      setStatus({ type: "success", message: successMessage });
    } catch (error) {
      setStatus({ type: "error", message: parseError(error) });
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  const giveRightToVote = useCallback(async (voter: string) => {
    const contract = await getWriteContract();
    await execute(() => contract.giveRightToVote(voter), `Право голоса выдано адресу ${voter}`);
  }, [execute, getWriteContract]);

  const delegateVote = useCallback(async (to: string) => {
    const contract = await getWriteContract();
    await execute(() => contract.delegate(to), `Голос успешно делегирован адресу ${to}`);
  }, [execute, getWriteContract]);

  const vote = useCallback(async (proposal: number) => {
    const contract = await getWriteContract();
    await execute(() => contract.vote(proposal), `Голос отправлен за кандидата #${proposal}`);
  }, [execute, getWriteContract]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!window.ethereum) return;

    const onAccountsChanged = (accounts: string[]) => {
      const selected = accounts[0] || "";
      setAccount(selected);
      refresh(selected);
    };

    const onChainChanged = () => {
      refresh();
    };

    window.ethereum.on("accountsChanged", onAccountsChanged);
    window.ethereum.on("chainChanged", onChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", onAccountsChanged);
      window.ethereum?.removeListener("chainChanged", onChainChanged);
    };
  }, [refresh]);

  const isChairperson = account.toLowerCase() === chairperson.toLowerCase() && !!account;
  const hasRightToVote = (voterInfo?.weight || 0) > 0;

  return {
    account,
    chairperson,
    proposals,
    winner,
    voterInfo,
    loading,
    status,
    networkOk,
    contractAddress: CONTRACT_ADDRESS,
    isChairperson,
    hasRightToVote,
    connectWallet,
    switchToBscTestnet,
    refresh,
    giveRightToVote,
    delegateVote,
    vote,
  };
}
