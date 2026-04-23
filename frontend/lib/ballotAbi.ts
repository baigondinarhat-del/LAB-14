export const ballotAbi = [
  "function chairperson() view returns (address)",
  "function winnerName() view returns (bytes32)",
  "function winningProposal() view returns (uint256)",
  "function proposals(uint256) view returns (bytes32 name, uint256 voteCount)",
  "function getProposals() view returns ((bytes32 name, uint256 voteCount)[])",
  "function getVoter(address voter) view returns ((uint256 weight, bool voted, address delegate, uint256 vote))",
  "function giveRightToVote(address voter)",
  "function delegate(address to)",
  "function vote(uint256 proposal)"
] as const;
