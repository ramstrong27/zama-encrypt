# Encrypted Messages Smart Contracts

Smart contracts for the Encrypted Secret Messages dApp using Zama FHEVM.

## Contract: EncryptedMessages.sol

Main contract that handles encrypted message storage and retrieval.

### Key Features

- Send encrypted messages to recipients
- Retrieve messages (only recipients can decrypt)
- Track sent and received messages
- Mark messages as read
- Get user statistics

### Functions

#### `sendMessage(address recipient, bytes encryptedMessage)`
Sends an encrypted message to a recipient.

**Parameters:**
- `recipient`: Address of the message recipient
- `encryptedMessage`: Encrypted message content as bytes

**Returns:** `uint256` - Message ID

**Events:**
- `MessageSent(uint256 indexed messageId, address indexed sender, address indexed recipient, uint256 timestamp)`

#### `getMessage(uint256 messageId)`
Retrieves an encrypted message. Only the recipient can call this function.

**Parameters:**
- `messageId`: ID of the message to retrieve

**Returns:** `Message` struct

**Reverts:**
- `MessageNotFound()` - If message doesn't exist
- `UnauthorizedAccess()` - If caller is not the recipient

#### `getMyMessages()`
Returns all message IDs for the current user (sent + received).

**Returns:**
- `sentIds`: Array of sent message IDs
- `receivedIds`: Array of received message IDs

#### `getSentMessages(address user)`
Returns message IDs sent by a user.

**Parameters:**
- `user`: Address of the user

**Returns:** `uint256[]` - Array of message IDs

#### `getReceivedMessages(address user)`
Returns message IDs received by a user.

**Parameters:**
- `user`: Address of the user

**Returns:** `uint256[]` - Array of message IDs

#### `markAsRead(uint256 messageId)`
Marks a message as read. Only the recipient can call this function.

**Parameters:**
- `messageId`: ID of the message to mark as read

**Events:**
- `MessageRead(uint256 indexed messageId, address indexed reader, uint256 timestamp)`

**Reverts:**
- `MessageNotFound()` - If message doesn't exist
- `UnauthorizedAccess()` - If caller is not the recipient

#### `getUserStats(address user)`
Returns user statistics.

**Parameters:**
- `user`: Address of the user

**Returns:**
- `sentCount`: Number of sent messages
- `receivedCount`: Number of received messages
- `unreadCount`: Number of unread messages

#### `getTotalMessages()`
Returns the total number of messages in the system.

**Returns:** `uint256` - Total message count

## Development

### Compile
```bash
npm run compile
```

### Test
```bash
npm run test
```

### Coverage
```bash
npm run coverage
```

### Deploy
```bash
npm run deploy:devnet
```

## Security

- Access control enforced at contract level
- Only recipients can read their messages
- Input validation for addresses and message content
- Custom errors for gas efficiency
- Reentrancy protection (future enhancement)

## License

MIT

