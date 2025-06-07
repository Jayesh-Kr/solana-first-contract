# Creating Your First Solana Smart Contract

This repository contains a simple Solana smart contract that implements a counter with increment and decrement functionality. Follow the steps below to set up, build, and deploy your first Solana smart contract.

## Prerequisites

- [Rust](https://www.rust-lang.org/tools/install)
- [Solana CLI](https://docs.solana.com/cli/install-solana-cli-tools)
- [Git](https://git-scm.com/downloads) (optional)

## Project Setup

1. Clone this repository, or create your own:
   ```bash
   git clone https://github.com/yourusername/solana_contract.git
   # OR
   mkdir solana_contract
   cd solana_contract
   ```

2. Initialize a new Rust library project:
   ```bash
   cargo init --lib
   ```

3. Add the required dependencies:
   ```bash
   cargo add borsh borsh-derive solana-program@1.18.26
   ```

4. Update your `Cargo.toml` file to include:
   ```toml
   [lib]
   crate-type = ["cdylib", "lib"]
   ```

5. Navigate to the source directory:
   ```bash
   cd src
   ```

6. Write your contract in `lib.rs`. The provided example implements a simple counter program that can be incremented or decremented.

## Understanding the Contract

The sample contract implements:

- A `Counter` struct to store the counter value
- `CounterInstruction` enum with `Increment` and `Decrement` variants
- A program entrypoint that processes these instructions
- Borsh serialization/deserialization for data handling

## Building the Contract

### Option 1: Building on Linux or WSL

```bash
cargo build-sbf
```

### Option 2: Building on Windows or macOS

Since `cargo build-sbf` doesn't work directly on Windows or macOS:

1. Go to [Solana Playground](https://beta.soipg.io)
2. Paste your `lib.rs` code
3. Compile the project
4. Export the `.so` file

## Deploying the Contract

1. After building, navigate to the deploy directory:
   ```bash
   cd target/deploy
   ```

2. Start a local Solana validator (in a separate terminal):
   ```bash
   solana-test-validator
   # OR
   solana-test-validator --reset
   ```

3. Set the Solana RPC URL (in your deployment terminal):
   ```bash
   # Choose one:
   solana config set --url http://127.0.0.1:8899
   # OR
   solana config set --url https://api.devnet.solana.com
   # OR
   solana config set --url https://api.mainnet-beta.solana.com
   ```

4. Check your balance:
   ```bash
   solana balance
   ```
- If you don't have a keypair generate
    ```bash
    solana-keygen new
    ```

5. If you need SOL tokens for deployment:
   ```bash
   solana airdrop 10  # Only works on localhost and devnet
   ```

6. Deploy the program:
   ```bash
   solana program deploy ./contract.so
   ```

7. Save the Program ID that is output after successful deployment. You'll need it to interact with your contract.

## Interacting with the Contract

To interact with your deployed contract, you'll need to create a client application that:

1. Creates a transaction
2. Serializes the instruction data (Increment or Decrement)
3. Sends the transaction to the Solana network

Check the Solana documentation for more details on building client applications.

## Testing

It's recommended to test your contract thoroughly before deployment:

1. Unit tests: Add tests in your `lib.rs` file
2. Integration tests: Create client scripts to test the deployed program

## Resources

- [Solana Documentation](https://docs.solana.com/)
- [Rust Documentation](https://doc.rust-lang.org/book/)
- [Borsh Serialization](https://borsh.io/)