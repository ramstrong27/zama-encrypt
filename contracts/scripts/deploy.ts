import { ethers } from "hardhat";
import * as fs from "fs";
import * as path from "path";
import hre from "hardhat";

async function main() {
  console.log("Deploying EncryptedMessages contract...");
  console.log("Network:", hre.network.name);

  try {
    const [deployer] = await ethers.getSigners();
    if (!deployer) {
      throw new Error("No deployer account found. Check your PRIVATE_KEY in .env");
    }
    
    console.log("Deploying with account:", deployer.address);
    
    const balance = await ethers.provider.getBalance(deployer.address);
    const balanceEth = ethers.formatEther(balance);
    console.log("Account balance:", balanceEth, "ETH");

    if (balance === 0n) {
      throw new Error("Account has zero balance. Please fund your account with testnet ETH.");
    }

    // Check if balance is too low (less than 0.001 ETH)
    if (parseFloat(balanceEth) < 0.001) {
      console.warn("⚠️  Warning: Account balance is very low. Deployment may fail.");
    }

    console.log("Deploying contract...");
    const EncryptedMessages = await ethers.getContractFactory("EncryptedMessages");
    
    const encryptedMessages = await EncryptedMessages.deploy();
    console.log("Waiting for deployment confirmation...");
    await encryptedMessages.waitForDeployment();

    const address = await encryptedMessages.getAddress();
    console.log("✅ EncryptedMessages deployed to:", address);

    // Save deployment info
    const deploymentInfo = {
      address,
      network: hre.network.name,
      timestamp: new Date().toISOString(),
    };

    const exportsDir = path.join(__dirname, "../exports");
    if (!fs.existsSync(exportsDir)) {
      fs.mkdirSync(exportsDir, { recursive: true });
    }

    fs.writeFileSync(
      path.join(exportsDir, "deployment.json"),
      JSON.stringify(deploymentInfo, null, 2)
    );

    // Get contract ABI
    try {
      const artifact = await ethers.getContractFactory("EncryptedMessages");
      const abi = artifact.interface.format("json");
      
      if (typeof abi === 'string') {
        fs.writeFileSync(
          path.join(exportsDir, "abi.json"),
          abi
        );
      } else {
        fs.writeFileSync(
          path.join(exportsDir, "abi.json"),
          JSON.stringify(abi, null, 2)
        );
      }
    } catch (abiError) {
      console.warn("⚠️  Warning: Could not save ABI:", abiError);
    }

    console.log("Deployment info saved to exports/");
    console.log("\n📋 Next steps:");
    console.log("1. Copy the contract address above");
    console.log("2. Update frontend/.env.local with NEXT_PUBLIC_CONTRACT_ADDRESS=" + address);
    console.log("3. Restart the frontend dev server");
  } catch (error: any) {
    console.error("\n❌ Deployment failed!");
    if (error.message) {
      console.error("Error:", error.message);
    } else {
      console.error("Error:", error);
    }
    
    // Provide helpful error messages
    if (error.message?.includes("insufficient funds")) {
      console.error("\n💡 Tip: Get testnet ETH from a faucet:");
      console.error("   - Sepolia: https://sepoliafaucet.com/");
      console.error("   - Zama Devnet: Usually free");
    } else if (error.message?.includes("network") || error.message?.includes("connection")) {
      console.error("\n💡 Tip: Check your RPC_URL in .env file");
      console.error("   - Verify the RPC endpoint is accessible");
      console.error("   - Try an alternative RPC provider (Infura, Alchemy)");
    } else if (error.message?.includes("PRIVATE_KEY") || error.message?.includes("account")) {
      console.error("\n💡 Tip: Check your PRIVATE_KEY in .env file");
      console.error("   - Ensure it's set correctly");
      console.error("   - Use a test account only");
    }
    
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Unexpected error:", error);
    process.exit(1);
  });

