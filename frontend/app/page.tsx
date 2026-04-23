"use client";

import { ActionForms } from "@/components/ActionForms";
import { CandidateList } from "@/components/CandidateList";
import { StatusPanel } from "@/components/StatusPanel";
import { WalletBar } from "@/components/WalletBar";
import { useBallot } from "@/hooks/useBallot";

export default function HomePage() {
  const {
    account,
    chairperson,
    proposals,
    winner,
    voterInfo,
    loading,
    status,
    networkOk,
    contractAddress,
    isChairperson,
    hasRightToVote,
    connectWallet,
    switchToBscTestnet,
    giveRightToVote,
    delegateVote,
    vote,
  } = useBallot();

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-main glass">
          <div className="badge">Laboratory Work #14 · Ballot dApp</div>
          <h1>
            Apple-like<br />
            voting dashboard
          </h1>
          <p>
            Учебное dApp-приложение для децентрализованного голосования в сети BNB Smart Chain Testnet.
            Интерфейс показывает список кандидатов, текущего лидера, статус пользователя и позволяет выполнять
            все основные действия контракта: выдачу права голоса, делегирование и голосование.
          </p>

          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="label">Кандидатов</div>
              <div className="value">{proposals.length}</div>
            </div>
            <div className="kpi-card">
              <div className="label">Победитель</div>
              <div className="value" style={{ fontSize: "1.2rem" }}>{winner}</div>
            </div>
            <div className="kpi-card">
              <div className="label">Статус</div>
              <div className="value" style={{ fontSize: "1.2rem" }}>{isChairperson ? "Chairperson" : account ? "Voter" : "Guest"}</div>
            </div>
          </div>
        </div>

        <WalletBar
          account={account}
          networkOk={networkOk}
          loading={loading}
          onConnect={connectWallet}
          onSwitchNetwork={switchToBscTestnet}
        />
      </section>

      <section className="layout-grid">
        <CandidateList proposals={proposals} winner={winner} />

        <StatusPanel
          account={account}
          chairperson={chairperson}
          winner={winner}
          voterInfo={voterInfo}
          isChairperson={isChairperson}
          hasRightToVote={hasRightToVote}
          contractAddress={contractAddress}
        />
      </section>

      <section className="layout-grid" style={{ alignItems: "start" }}>
        <div className="panel">
          <h2>Действия пользователя</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7, marginTop: 0 }}>
            Кнопки автоматически блокируются, если кошелек не подключен, выбрана неверная сеть,
            у пользователя нет права голоса или голос уже был отдан ранее.
          </p>
          <ActionForms
            proposals={proposals}
            loading={loading}
            isChairperson={isChairperson}
            hasRightToVote={hasRightToVote}
            voterAlreadyVoted={Boolean(voterInfo?.voted)}
            networkOk={networkOk}
            account={account}
            onGiveRightToVote={giveRightToVote}
            onDelegate={delegateVote}
            onVote={vote}
          />
        </div>

        <div className="panel">
          <h2>Системные сообщения</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7, marginTop: 0 }}>
            Здесь отображаются ошибки MetaMask, причины отклонённых транзакций и подтверждения успешных операций.
          </p>

          {status ? (
            <div className={`alert ${status.type}`}>
              {status.message}
            </div>
          ) : (
            <div className="status-card">
              <div className="mini-label">Ожидание действий</div>
              <div style={{ marginTop: 8 }}>
                Подключите MetaMask и выполните нужную транзакцию.
              </div>
            </div>
          )}

          <div className="status-card" style={{ marginTop: 14 }}>
            <div className="mini-label">Что проверить перед сдачей лабораторной</div>
            <ul style={{ margin: "10px 0 0", paddingLeft: 18, color: "var(--muted)", lineHeight: 1.8 }}>
              <li>Контракт задеплоен в BNB Smart Chain Testnet</li>
              <li>Адрес контракта вставлен в <code>.env.local</code></li>
              <li>Chairperson определён правильно</li>
              <li>Право голоса и делегирование работают из разных аккаунтов</li>
              <li>Контракт верифицирован в explorer</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="footer-note">
        Сделано в стиле студенческой лабораторной: без лишней магии, с понятной структурой и реальными сценариями проверки.
      </div>
    </main>
  );
}
