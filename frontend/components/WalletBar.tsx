"use client";

import { shortAddress } from "@/lib/format";

type Props = {
  account: string;
  networkOk: boolean;
  loading: boolean;
  onConnect: () => void;
  onSwitchNetwork: () => void;
};

export function WalletBar({ account, networkOk, loading, onConnect, onSwitchNetwork }: Props) {
  return (
    <div className="hero-side glass">
      <div>
        <div className="mini-label">Кошелек</div>
        <div style={{ fontSize: "1.3rem", fontWeight: 700, marginTop: 8 }}>
          {account ? shortAddress(account) : "Не подключен"}
        </div>
      </div>

      <div>
        <div className="mini-label">Сеть</div>
        <div style={{ fontSize: "1rem", marginTop: 8 }}>
          {networkOk ? "BNB Smart Chain Testnet" : "Неверная сеть"}
        </div>
      </div>

      {!account ? (
        <button className="button" onClick={onConnect} disabled={loading}>
          Подключить MetaMask
        </button>
      ) : !networkOk ? (
        <button className="button secondary" onClick={onSwitchNetwork} disabled={loading}>
          Переключить на BNB Testnet
        </button>
      ) : (
        <div className="badge">Готово к взаимодействию</div>
      )}
    </div>
  );
}
