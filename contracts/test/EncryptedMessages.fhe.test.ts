import { expect } from "chai";
import { ethers, fhevm } from "hardhat";
import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";
import { FhevmType } from "@fhevm/hardhat-plugin";

type Signers = {
  deployer: HardhatEthersSigner;
  sender: HardhatEthersSigner;
  recipient: HardhatEthersSigner;
  other: HardhatEthersSigner;
};

async function deployFixture() {
  const factory = await ethers.getContractFactory("EncryptedMessages");
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  return { contract, address };
}

describe("EncryptedMessages FHE", function () {
  let signers: Signers;
  let encryptedMessages: any;
  let contractAddress: string;

  before(async function () {
    const ethSigners: HardhatEthersSigner[] = await ethers.getSigners();
    signers = {
      deployer: ethSigners[0],
      sender: ethSigners[1],
      recipient: ethSigners[2],
      other: ethSigners[3],
    };
  });

  beforeEach(async () => {
    ({ contract: encryptedMessages, address: contractAddress } = await deployFixture());
  });

  describe("Deployment", function () {
    it("Should deploy successfully", async function () {
      expect(contractAddress).to.be.properAddress;
    });

    it("Should have zero messages initially", async function () {
      const total = await encryptedMessages.getTotalMessages();
      expect(total).to.equal(0);
    });
  });

  describe("Sending Encrypted Messages", function () {
    it("Should send an encrypted message successfully", async function () {
      const message = "Hello, this is a secret message!";
      const messageBytes = new TextEncoder().encode(message);
      const messageLength = messageBytes.length;

      // Encrypt message length as euint32
      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, signers.sender.address)
        .add32(messageLength)
        .encrypt();

      // Compute keccak256 hash of message (bytes32, not encrypted)
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes(message));

      // Convert raw message bytes to hex string
      const rawEncryptedBytes = ethers.hexlify(messageBytes);

      // Send message (contract expects bytes32 hash, not encrypted)
      const tx = await encryptedMessages
        .connect(signers.sender)
        .sendMessage(
          signers.recipient.address,
          encryptedLength.handles[0],
          encryptedLength.inputProof,
          messageHash,  // bytes32 hash (not encrypted)
          "0x",  // encryptedHashProof (not used, kept for compatibility)
          rawEncryptedBytes
        );
      await tx.wait();

      // Verify message was sent
      const total = await encryptedMessages.getTotalMessages();
      expect(total).to.equal(1);

      // Verify recipient can access
      const metadata = await encryptedMessages.getMessageMetadata(1);
      expect(metadata[0]).to.equal(signers.sender.address);
      expect(metadata[1]).to.equal(signers.recipient.address);
    });

    it("Should revert when sending to zero address", async function () {
      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, signers.sender.address)
        .add32(10)
        .encrypt();

      // Compute hash for zero address test
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes("test"));

      await expect(
        encryptedMessages
          .connect(signers.sender)
          .sendMessage(
            ethers.ZeroAddress,
            encryptedLength.handles[0],
            encryptedLength.inputProof,
            messageHash,  // bytes32 hash (not encrypted)
            "0x",  // encryptedHashProof (not used)
            ethers.hexlify(ethers.toUtf8Bytes("test"))  // rawEncryptedBytes
          )
      ).to.be.revertedWithCustomError(encryptedMessages, "InvalidRecipient");
    });
  });

  describe("Reading Encrypted Messages", function () {
    beforeEach(async function () {
      // Send a test message
      const message = "Test message";
      const messageBytes = new TextEncoder().encode(message);
      const messageLength = messageBytes.length;

      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, signers.sender.address)
        .add32(messageLength)
        .encrypt();

      // Compute keccak256 hash of message (bytes32, not encrypted)
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes(message));

      const rawEncryptedBytes = ethers.hexlify(messageBytes);

      await encryptedMessages
        .connect(signers.sender)
        .sendMessage(
          signers.recipient.address,
          encryptedLength.handles[0],
          encryptedLength.inputProof,
          messageHash,  // bytes32 hash (not encrypted)
          "0x",  // encryptedHashProof (not used)
          rawEncryptedBytes
        );
    });

    it("Should allow recipient to get encrypted message", async function () {
      const encrypted = await encryptedMessages
        .connect(signers.recipient)
        .getEncryptedMessage(1);

      expect(encrypted[0]).to.not.be.empty; // rawEncryptedBytes
      expect(encrypted[1]).to.not.be.empty; // encryptedHash
      expect(encrypted[2]).to.not.be.empty; // encryptedLength
    });

    it("Should revert when non-recipient tries to read", async function () {
      await expect(
        encryptedMessages.connect(signers.other).getEncryptedMessage(1)
      ).to.be.revertedWithCustomError(encryptedMessages, "UnauthorizedAccess");
    });
  });

  describe("User Stats", function () {
    it("Should return correct user stats", async function () {
      // Send a message
      const message = "Test";
      const messageBytes = new TextEncoder().encode(message);
      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, signers.sender.address)
        .add32(messageBytes.length)
        .encrypt();

      // Compute keccak256 hash of message (bytes32, not encrypted)
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes(message));

      await encryptedMessages
        .connect(signers.sender)
        .sendMessage(
          signers.recipient.address,
          encryptedLength.handles[0],
          encryptedLength.inputProof,
          messageHash,  // bytes32 hash (not encrypted)
          "0x",  // encryptedHashProof (not used)
          ethers.hexlify(messageBytes)
        );

      const [sentCount, receivedCount, unreadCount] = await encryptedMessages.getUserStats(signers.sender.address);

      expect(sentCount).to.equal(1);
      expect(receivedCount).to.equal(0);
      expect(unreadCount).to.equal(0);
    });
  });
});

