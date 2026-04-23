"use client";

type Proposal = {
  index: number;
  name: string;
  voteCount: number;
};

export function CandidateList({ proposals, winner }: { proposals: Proposal[]; winner: string }) {
  return (
    <div className="panel">
      <h2>Кандидаты</h2>
      <div className="candidate-grid">
        {proposals.map((proposal) => {
          const isWinner = proposal.name === winner;
          return (
            <div key={proposal.index} className="candidate-card">
              <div className="candidate-name">#{proposal.index} — {proposal.name}</div>
              <div className="vote-count">{proposal.voteCount}</div>
              <div className="mini-label">получено голосов</div>
              {isWinner && <div style={{ marginTop: 12 }} className="badge">Текущий лидер</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
