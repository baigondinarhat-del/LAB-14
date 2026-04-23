"use client";

import { shortAddress } from "@/lib/format";

type Props = {
  account: string;
  chairperson: string;
  winner: string;
  voterInfo: {
    weight: number;
    voted: boolean;
    delegate: string;
    vote: number;
  } | null;
  isChairperson: boolean;
  hasRightToVote: boolean;
  contractAddress: string;
};

export function StatusPanel({ account, chairperson, winner, voterInfo, isChairperson, hasRightToVote, contractAddress }: Props) {
  return (
    <div className="status-stack">
      <div className="status-card">
        <div className="mini-label">Контракт</div>
        <div style={{ fontWeight: 700, marginTop: 8 }}>{shortAddress(contractAddress)}</div>
      </div>
      <div className="status-card">
        <div className="status-line"><span>Chairperson</span><strong>{shortAddress(chairperson)}</strong></div>
        <div className="status-line"><span>Подключен</span><strong>{account ? shortAddress(account) : "—"}</strong></div>
        <div className="status-line"><span>Статус</span><strong>{isChairperson ? "Администратор" : "Избиратель"}</strong></div>
        <div className="status-line"><span>Право голоса</span><strong>{hasRightToVote ? "Есть" : "Нет"}</strong></div>
        <div className="status-line"><span>Вес голоса</span><strong>{voterInfo?.weight ?? 0}</strong></div>
        <div className="status-line"><span>Уже голосовал</span><strong>{voterInfo?.voted ? "Да" : "Нет"}</strong></div>
        <div className="status-line"><span>Делегат</span><strong>{voterInfo?.delegate && voterInfo.delegate !== "0x0000000000000000000000000000000000000000" ? shortAddress(voterInfo.delegate) : "—"}</strong></div>
        <div className="status-line"><span>Выбранный индекс</span><strong>{voterInfo?.voted ? voterInfo.vote : "—"}</strong></div>
      </div>
      <div className="status-card">
        <div className="mini-label">Текущий победитель</div>
        <div style={{ fontWeight: 700, fontSize: "1.3rem", marginTop: 8 }}>{winner}</div>
      </div>
    </div>
  );
}
