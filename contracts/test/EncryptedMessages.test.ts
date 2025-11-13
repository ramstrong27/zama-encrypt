import { expect } from "chai";
import { ethers, fhevm } from "hardhat";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

describe("EncryptedMessages", function () {
  let encryptedMessages: any;
  let owner: SignerWithAddress;
  let sender: SignerWithAddress;
  let recipient: SignerWithAddress;
  let other: SignerWithAddress;
  let contractAddress: string;

  // Helper function to send a message with FHE encryption
  async function sendMessageHelper(
    from: SignerWithAddress,
    to: string,
    message: string
  ) {
    const messageBytes = new TextEncoder().encode(message);
    const messageLength = messageBytes.length;

    // Encrypt message length as euint32
    const encryptedLength = await fhevm
      .createEncryptedInput(contractAddress, from.address)
      .add32(messageLength)
      .encrypt();

    // Compute keccak256 hash of message (bytes32, not encrypted)
    const messageHash = ethers.keccak256(ethers.toUtf8Bytes(message));

    // Convert raw message bytes to hex string
    const rawEncryptedBytes = ethers.hexlify(messageBytes);

    // Send message
    return await encryptedMessages
      .connect(from)
      .sendMessage(
        to,
        encryptedLength.handles[0],
        encryptedLength.inputProof,
        messageHash,
        "0x",  // encryptedHashProof (not used)
        rawEncryptedBytes
      );
  }

  beforeEach(async function () {
    [owner, sender, recipient, other] = await ethers.getSigners();

    const EncryptedMessages = await ethers.getContractFactory("EncryptedMessages");
    encryptedMessages = await EncryptedMessages.deploy();
    await encryptedMessages.waitForDeployment();
    contractAddress = await encryptedMessages.getAddress();
  });

  describe("Deployment", function () {
    it("Should deploy successfully", async function () {
      expect(await encryptedMessages.getAddress()).to.be.properAddress;
    });

    it("Should have zero messages initially", async function () {
      expect(await encryptedMessages.getTotalMessages()).to.equal(0);
    });
  });

  describe("Sending Messages", function () {
    const message = "Hello, this is encrypted!";

    it("Should send a message successfully", async function () {
      await expect(
        sendMessageHelper(sender, recipient.address, message)
      )
        .to.emit(encryptedMessages, "MessageSent")
        .withArgs(1, sender.address, recipient.address, (value: any) => value > 0);

      expect(await encryptedMessages.getTotalMessages()).to.equal(1);
    });

    it("Should revert when sending to zero address", async function () {
      const messageBytes = new TextEncoder().encode("test");
      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, sender.address)
        .add32(messageBytes.length)
        .encrypt();
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes("test"));

      await expect(
        encryptedMessages.connect(sender).sendMessage(
          ethers.ZeroAddress,
          encryptedLength.handles[0],
          encryptedLength.inputProof,
          messageHash,
          "0x",
          ethers.hexlify(messageBytes)
        )
      ).to.be.revertedWithCustomError(encryptedMessages, "InvalidRecipient");
    });

    it("Should revert when sending to self", async function () {
      const messageBytes = new TextEncoder().encode("test");
      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, sender.address)
        .add32(messageBytes.length)
        .encrypt();
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes("test"));

      await expect(
        encryptedMessages.connect(sender).sendMessage(
          sender.address,
          encryptedLength.handles[0],
          encryptedLength.inputProof,
          messageHash,
          "0x",
          ethers.hexlify(messageBytes)
        )
      ).to.be.revertedWithCustomError(encryptedMessages, "InvalidRecipient");
    });

    it("Should revert when sending empty message", async function () {
      const encryptedLength = await fhevm
        .createEncryptedInput(contractAddress, sender.address)
        .add32(0)
        .encrypt();
      const messageHash = ethers.keccak256(ethers.toUtf8Bytes(""));

      await expect(
        encryptedMessages.connect(sender).sendMessage(
          recipient.address,
          encryptedLength.handles[0],
          encryptedLength.inputProof,
          messageHash,
          "0x",
          "0x"  // empty bytes
        )
      ).to.be.revertedWithCustomError(encryptedMessages, "EmptyMessage");
    });

    it("Should track sent messages", async function () {
      await sendMessageHelper(sender, recipient.address, message);
      
      const sentMessages = await encryptedMessages.getSentMessages(sender.address);
      expect(sentMessages.length).to.equal(1);
      expect(sentMessages[0]).to.equal(1);
    });

    it("Should track received messages", async function () {
      await sendMessageHelper(sender, recipient.address, message);
      
      const receivedMessages = await encryptedMessages.getReceivedMessages(recipient.address);
      expect(receivedMessages.length).to.equal(1);
      expect(receivedMessages[0]).to.equal(1);
    });
  });

  describe("Reading Messages", function () {
    const message = "Secret message";

    beforeEach(async function () {
      await sendMessageHelper(sender, recipient.address, message);
    });

    it("Should allow recipient to get encrypted message", async function () {
      const encrypted = await encryptedMessages.connect(recipient).getEncryptedMessage(1);
      
      expect(encrypted[0]).to.not.be.empty; // rawEncryptedBytes
      expect(encrypted[1]).to.not.be.empty; // encryptedHash (bytes32)
      expect(encrypted[2]).to.not.be.empty; // encryptedLength (euint32)
    });

    it("Should allow recipient to get message metadata", async function () {
      const metadata = await encryptedMessages.connect(recipient).getMessageMetadata(1);
      
      expect(metadata[0]).to.equal(sender.address); // sender
      expect(metadata[1]).to.equal(recipient.address); // recipient
      expect(metadata[2]).to.be.gt(0); // timestamp
      expect(metadata[3]).to.be.false; // isRead
    });

    it("Should revert when non-recipient tries to read", async function () {
      await expect(
        encryptedMessages.connect(other).getEncryptedMessage(1)
      ).to.be.revertedWithCustomError(encryptedMessages, "UnauthorizedAccess");
    });

    it("Should revert when reading non-existent message", async function () {
      await expect(
        encryptedMessages.connect(recipient).getEncryptedMessage(999)
      ).to.be.revertedWithCustomError(encryptedMessages, "MessageNotFound");
    });
  });

  describe("Marking Messages as Read", function () {
    const message = "Read me";

    beforeEach(async function () {
      await sendMessageHelper(sender, recipient.address, message);
    });

    it("Should mark message as read", async function () {
      await expect(
        encryptedMessages.connect(recipient).markAsRead(1)
      )
        .to.emit(encryptedMessages, "MessageRead")
        .withArgs(1, recipient.address, (value: any) => value > 0);

      const metadata = await encryptedMessages.connect(recipient).getMessageMetadata(1);
      expect(metadata[3]).to.be.true; // isRead
    });

    it("Should revert when non-recipient tries to mark as read", async function () {
      await expect(
        encryptedMessages.connect(other).markAsRead(1)
      ).to.be.revertedWithCustomError(encryptedMessages, "UnauthorizedAccess");
    });

    it("Should not emit event when already read", async function () {
      await encryptedMessages.connect(recipient).markAsRead(1);
      
      await expect(
        encryptedMessages.connect(recipient).markAsRead(1)
      ).to.not.emit(encryptedMessages, "MessageRead");
    });
  });

  describe("User Stats", function () {
    const message = "Test message";

    it("Should return correct user stats", async function () {
      await sendMessageHelper(sender, recipient.address, message);
      await sendMessageHelper(recipient, sender.address, message);
      
      const [sentCount, receivedCount, unreadCount] = await encryptedMessages.getUserStats(sender.address);
      
      expect(sentCount).to.equal(1);
      expect(receivedCount).to.equal(1);
      expect(unreadCount).to.equal(1);
    });

    it("Should update unread count after marking as read", async function () {
      await sendMessageHelper(sender, recipient.address, message);
      
      let [, , unreadCount] = await encryptedMessages.getUserStats(recipient.address);
      expect(unreadCount).to.equal(1);
      
      await encryptedMessages.connect(recipient).markAsRead(1);
      
      [, , unreadCount] = await encryptedMessages.getUserStats(recipient.address);
      expect(unreadCount).to.equal(0);
    });
  });

  describe("Multiple Messages", function () {
    const message = "Message";

    it("Should handle multiple messages correctly", async function () {
      await sendMessageHelper(sender, recipient.address, message);
      await sendMessageHelper(sender, recipient.address, message);
      await sendMessageHelper(recipient, sender.address, message);
      
      expect(await encryptedMessages.getTotalMessages()).to.equal(3);
      
      const [sentIds, receivedIds] = await encryptedMessages.connect(sender).getMyMessages();
      expect(sentIds.length).to.equal(2);
      expect(receivedIds.length).to.equal(1);
    });
  });
});

