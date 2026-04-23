"use client";

import { useState } from "react";

type Proposal = {
  index: number;
  name: string;
  voteCount: number;
};

type Props = {
  proposals: Proposal[];
  loading: boolean;
  isChairperson: boolean;
  hasRightToVote: boolean;
  voterAlreadyVoted: boolean;
  networkOk: boolean;
  account: string;
  onGiveRightToVote: (address: string) => Promise<void>;
  onDelegate: (address: string) => Promise<void>;
  onVote: (proposal: number) => Promise<void>;
};

export function ActionForms({
  proposals,
  loading,
  isChairperson,
  hasRightToVote,
  voterAlreadyVoted,
  networkOk,
  account,
  onGiveRightToVote,
  onDelegate,
  onVote,
}: Props) {
  const [grantAddress, setGrantAddress] = useState("");
  const [delegateAddress, setDelegateAddress] = useState("");
  const [proposalIndex, setProposalIndex] = useState("0");

  const walletReady = !!account && networkOk;

  return (
    <div className="action-stack">
      <div className="form-card">
        <h3>Выдача права голоса</h3>
        <p>Доступно только chairperson. Используется для регистрации нового избирателя в системе.</p>
        <div className="field">
          <label>Адрес избирателя</label>
          <input className="input" value={grantAddress} onChange={(e) => setGrantAddress(e.target.value)} placeholder="0x..." />
        </div>
        <button
          className="button"
          disabled={loading || !walletReady || !isChairperson || !grantAddress}
          onClick={() => onGiveRightToVote(grantAddress)}
        >
          Выдать право голоса
        </button>
      </div>

      <div className="form-card">
        <h3>Делегирование</h3>
        <p>Если пользователь не хочет голосовать сам, он может передать свой голос другому адресу.</p>
        <div className="field">
          <label>Кому делегировать</label>
          <input className="input" value={delegateAddress} onChange={(e) => setDelegateAddress(e.target.value)} placeholder="0x..." />
        </div>
        <button
          className="button"
          disabled={loading || !walletReady || !hasRightToVote || voterAlreadyVoted || !delegateAddress}
          onClick={() => onDelegate(delegateAddress)}
        >
          Делегировать голос
        </button>
      </div>

      <div className="form-card">
        <h3>Голосование</h3>
        <p>Голос можно отдать только один раз. После подтверждения в MetaMask данные обновятся автоматически.</p>
        <div className="field">
          <label>Выберите кандидата</label>
          <select className="select" value={proposalIndex} onChange={(e) => setProposalIndex(e.target.value)}>
            {proposals.map((proposal) => (
              <option key={proposal.index} value={proposal.index}>
                #{proposal.index} — {proposal.name}
              </option>
            ))}
          </select>
        </div>
        <button
          className="button"
          disabled={loading || !walletReady || !hasRightToVote || voterAlreadyVoted || proposals.length === 0}
          onClick={() => onVote(Number(proposalIndex))}
        >
          Проголосовать
        </button>
      </div>
    </div>
  );
}
