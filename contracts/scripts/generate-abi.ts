import * as fs from "fs";
import * as path from "path";
import { ethers } from "hardhat";

/**
 * Generate ABI from compiled contract and save to frontend
 */
async function main() {
  console.log("Generating ABI from compiled contract...");

  // Read the compiled artifact
  const artifactPath = path.join(__dirname, "../artifacts/contracts/EncryptedMessages.sol/EncryptedMessages.json");
  
  if (!fs.existsSync(artifactPath)) {
    console.error("❌ Contract not compiled. Run 'npm run compile' first.");
    process.exit(1);
  }

  try {
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
    const abi = artifact.abi;

    if (!abi || !Array.isArray(abi)) {
      console.error("❌ Invalid ABI in artifact file");
      process.exit(1);
    }

    // Save to frontend contracts directory
    const frontendAbiPath = path.join(__dirname, "../../frontend/contracts/EncryptedMessages.json");
    const frontendDir = path.dirname(frontendAbiPath);
    
    if (!fs.existsSync(frontendDir)) {
      fs.mkdirSync(frontendDir, { recursive: true });
    }

    fs.writeFileSync(frontendAbiPath, JSON.stringify(abi, null, 2));
    console.log(`✅ ABI saved to ${frontendAbiPath}`);
    console.log(`   Found ${abi.length} ABI entries`);
  } catch (error) {
    console.error("❌ Error generating ABI:", error);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

