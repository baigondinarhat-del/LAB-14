import { ethers, network, run } from "hardhat";

function toBytes32(name: string) {
  return ethers.encodeBytes32String(name);
}

async function main() {
  const candidates = ["Alice", "Bob", "Charlie", "Diana"];
  const proposalNames = candidates.map(toBytes32);

  console.log("Network:", network.name);
  console.log("Candidates:", candidates.join(", "));

  const Ballot = await ethers.getContractFactory("Ballot");
  const ballot = await Ballot.deploy(proposalNames);
  await ballot.waitForDeployment();

  const address = await ballot.getAddress();
  console.log("Ballot deployed to:", address);
  console.log("Verify with:");
  console.log(`npx hardhat verify --network ${network.name} ${address} --constructor-args verify-args.js`);

  if (network.name !== "hardhat" && network.name !== "localhost") {
    console.log("Waiting for block confirmations before verify...");
    await ballot.deploymentTransaction()?.wait(6);

    try {
      await run("verify:verify", {
        address,
        constructorArguments: proposalNames,
      });
      console.log("Verification completed.");
    } catch (error: any) {
      console.log("Verification skipped/failed:", error?.message || error);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
