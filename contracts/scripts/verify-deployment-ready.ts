import * as fs from "fs";
import * as path from "path";

/**
 * Verify deployment readiness
 */
function main() {
  console.log("🔍 Verifying deployment readiness...\n");

  let allReady = true;

  // Check 1: Environment file
  const envPath = path.join(__dirname, "../.env");
  if (!fs.existsSync(envPath)) {
    console.log("❌ .env file not found");
    console.log("   → Create it from env.template: cp env.template .env");
    allReady = false;
  } else {
    const envContent = fs.readFileSync(envPath, "utf8");
    if (!envContent.includes("PRIVATE_KEY=") || envContent.match(/PRIVATE_KEY=\s*$/m)) {
      console.log("⚠️  .env file exists but PRIVATE_KEY not set");
      allReady = false;
    } else if (!envContent.includes("RPC_URL=") || envContent.match(/RPC_URL=\s*$/m)) {
      console.log("⚠️  .env file exists but RPC_URL not set");
      allReady = false;
    } else {
      console.log("✅ .env file configured");
    }
  }

  // Check 2: Contract compilation
  const artifactPath = path.join(__dirname, "../artifacts/contracts/EncryptedMessages.sol/EncryptedMessages.json");
  if (!fs.existsSync(artifactPath)) {
    console.log("❌ Contract not compiled");
    console.log("   → Run: npm run compile");
    allReady = false;
  } else {
    console.log("✅ Contract compiled");
  }

  // Check 3: ABI generated
  const abiPath = path.join(__dirname, "../../frontend/contracts/EncryptedMessages.json");
  if (!fs.existsSync(abiPath)) {
    console.log("⚠️  ABI not generated for frontend");
    console.log("   → Run: npm run generate-abi");
    allReady = false;
  } else {
    console.log("✅ ABI generated for frontend");
  }

  // Check 4: Tests (optional but recommended)
  console.log("\n📝 Note: Run 'npm run test' to verify all tests pass");

  // Summary
  console.log("\n" + "=".repeat(50));
  if (allReady) {
    console.log("✅ Ready to deploy!");
    console.log("\nNext steps:");
    console.log("1. Ensure your account has testnet ETH");
    console.log("2. Run: npx hardhat run scripts/deploy.ts --network sepolia");
    console.log("3. Copy the contract address");
    console.log("4. Update frontend/.env.local with the address");
  } else {
    console.log("⚠️  Not ready yet - fix the issues above");
  }
  console.log("=".repeat(50));
}

main();

