// SPDX-License-Identifier: BSD-3-Clause-Clear
pragma solidity ^0.8.24;

import { FHE, euint32, externalEuint32 } from "@fhevm/solidity/lib/FHE.sol";
import { EthereumConfig } from "@fhevm/solidity/config/ZamaConfig.sol";

/**
 * @title EncryptedMessages
 * @notice A contract for sending encrypted messages on-chain using FHE
 * @dev Messages are stored encrypted and only recipients can decrypt them
 */
contract EncryptedMessages is EthereumConfig {
    /**
     * @notice Message structure
     * @param id Unique message identifier
     * @param sender Address of the message sender
     * @param recipient Address of the message recipient
     * @param encryptedContentHash Hash of encrypted message content (stored as ebytes32)
     * @param messageLength Encrypted length of the message
     * @param timestamp Block timestamp when message was sent
     * @param isRead Whether the message has been read
     */
    struct Message {
        uint256 id;
        address sender;
        address recipient;
        bytes32 encryptedContentHash; // Hash of encrypted message (stored as bytes32 for 0.9.0 compatibility)
        euint32 messageLength; // Encrypted message length
        uint256 timestamp;
        bool isRead;
    }

    // State variables
    uint256 private _messageCounter;
    mapping(uint256 => Message) private _messages;
    mapping(address => uint256[]) private _sentMessages;
    mapping(address => uint256[]) private _receivedMessages;
    // Store encrypted message content separately (messageId => encrypted bytes)
    mapping(uint256 => bytes) private _encryptedContent;

    // Events
    event MessageSent(
        uint256 indexed messageId,
        address indexed sender,
        address indexed recipient,
        uint256 timestamp
    );

    event MessageRead(
        uint256 indexed messageId,
        address indexed reader,
        uint256 timestamp
    );

    // Errors
    error InvalidRecipient();
    error MessageNotFound();
    error UnauthorizedAccess();
    error EmptyMessage();

    /**
     * @notice Send an encrypted message to a recipient
     * @param recipient Address of the message recipient
     * @param encryptedMessageLength Encrypted length of the message (external type)
     * @param encryptedLengthProof Proof for encrypted length
     * @param messageHash Hash of message content (bytes32 for 0.9.0 compatibility)
     * @param rawEncryptedBytes Raw encrypted message bytes for storage
     * @return messageId The ID of the created message
     */
    function sendMessage(
        address recipient,
        externalEuint32 encryptedMessageLength,
        bytes calldata encryptedLengthProof,
        bytes32 messageHash, // Using bytes32 instead of externalEbytes32 for 0.9.0 compatibility
        bytes calldata /* encryptedHashProof */, // Kept for future compatibility
        bytes calldata rawEncryptedBytes
    ) external returns (uint256) {
        if (recipient == address(0)) {
            revert InvalidRecipient();
        }
        if (recipient == msg.sender) {
            revert InvalidRecipient();
        }
        if (rawEncryptedBytes.length == 0) {
            revert EmptyMessage();
        }

        // Convert external encrypted types to internal
        euint32 messageLength = FHE.fromExternal(encryptedMessageLength, encryptedLengthProof);
        // Note: ebytes32 not available in 0.9.0, using bytes32 hash instead

        _messageCounter++;
        uint256 messageId = _messageCounter;

        Message memory newMessage = Message({
            id: messageId,
            sender: msg.sender,
            recipient: recipient,
            encryptedContentHash: messageHash,
            messageLength: messageLength,
            timestamp: block.timestamp,
            isRead: false
        });

        _messages[messageId] = newMessage;
        _encryptedContent[messageId] = rawEncryptedBytes;
        _sentMessages[msg.sender].push(messageId);
        _receivedMessages[recipient].push(messageId);

        // Allow recipient to decrypt (only messageLength is encrypted in 0.9.0)
        FHE.allow(messageLength, recipient);

        emit MessageSent(messageId, msg.sender, recipient, block.timestamp);

        return messageId;
    }

    /**
     * @notice Get encrypted message content (only recipient can call)
     * @param messageId The ID of the message to retrieve
     * @return encryptedContent Raw encrypted message bytes
     * @return encryptedHash Encrypted hash of the message
     * @return encryptedLength Encrypted length of the message
     */
    function getEncryptedMessage(
        uint256 messageId
    ) external view returns (bytes memory encryptedContent, bytes32 encryptedHash, euint32 encryptedLength) {
        Message memory message = _messages[messageId];
        
        if (message.id == 0) {
            revert MessageNotFound();
        }
        
        if (message.recipient != msg.sender) {
            revert UnauthorizedAccess();
        }

        return (
            _encryptedContent[messageId],
            message.encryptedContentHash,
            message.messageLength
        );
    }

    /**
     * @notice Get message metadata (public, but encrypted content requires recipient access)
     * @param messageId The ID of the message
     * @return sender Address of the sender
     * @return recipient Address of the recipient
     * @return timestamp Block timestamp
     * @return isRead Whether message has been read
     */
    function getMessageMetadata(
        uint256 messageId
    ) external view returns (address sender, address recipient, uint256 timestamp, bool isRead) {
        Message memory message = _messages[messageId];
        
        if (message.id == 0) {
            revert MessageNotFound();
        }

        return (message.sender, message.recipient, message.timestamp, message.isRead);
    }

    /**
     * @notice Get all message IDs for the current user (sent + received)
     * @return sentIds Array of sent message IDs
     * @return receivedIds Array of received message IDs
     */
    function getMyMessages()
        external
        view
        returns (uint256[] memory sentIds, uint256[] memory receivedIds)
    {
        return (
            _sentMessages[msg.sender],
            _receivedMessages[msg.sender]
        );
    }

    /**
     * @notice Get message IDs sent by a user
     * @param user Address of the user
     * @return Array of message IDs
     */
    function getSentMessages(
        address user
    ) external view returns (uint256[] memory) {
        return _sentMessages[user];
    }

    /**
     * @notice Get message IDs received by a user
     * @param user Address of the user
     * @return Array of message IDs
     */
    function getReceivedMessages(
        address user
    ) external view returns (uint256[] memory) {
        return _receivedMessages[user];
    }

    /**
     * @notice Mark a message as read (only recipient can call)
     * @param messageId The ID of the message to mark as read
     */
    function markAsRead(uint256 messageId) external {
        Message storage message = _messages[messageId];
        
        if (message.id == 0) {
            revert MessageNotFound();
        }
        
        if (message.recipient != msg.sender) {
            revert UnauthorizedAccess();
        }

        if (!message.isRead) {
            message.isRead = true;
            emit MessageRead(messageId, msg.sender, block.timestamp);
        }
    }

    /**
     * @notice Get message count for a user
     * @param user Address of the user
     * @return sentCount Number of sent messages
     * @return receivedCount Number of received messages
     * @return unreadCount Number of unread messages
     */
    function getUserStats(
        address user
    )
        external
        view
        returns (
            uint256 sentCount,
            uint256 receivedCount,
            uint256 unreadCount
        )
    {
        sentCount = _sentMessages[user].length;
        receivedCount = _receivedMessages[user].length;

        uint256[] memory received = _receivedMessages[user];
        for (uint256 i = 0; i < received.length; i++) {
            if (!_messages[received[i]].isRead) {
                unreadCount++;
            }
        }
    }

    /**
     * @notice Get total number of messages
     * @return Total message count
     */
    function getTotalMessages() external view returns (uint256) {
        return _messageCounter;
    }
}
