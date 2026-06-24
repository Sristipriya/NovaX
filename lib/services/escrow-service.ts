import { Keypair, Horizon, TransactionBuilder, Networks, Asset, Operation, BASE_FEE } from '@stellar/stellar-sdk';

const server = new Horizon.Server('https://horizon-testnet.stellar.org');

/**
 * Simulates the Escrow releasing funds to the NovaX user.
 * In a production Soroban environment, this would invoke the smart contract.
 * Here, we dynamically generate a funded testnet account (acting as the Escrow Vault)
 * and send a native XLM payment to the user to demonstrate the balance actually moving.
 */
export async function simulateEscrowRelease(receiverAddress: string, amount: string): Promise<string> {
  // 1. Generate an ephemeral Escrow Vault
  const vault = Keypair.random();
  const vaultPubKey = vault.publicKey();
  
  // 2. Fund the Vault via Friendbot (Simulating Client Deposit)
  const friendbotResp = await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(vaultPubKey)}`);
  if (!friendbotResp.ok) {
    throw new Error('Failed to fund escrow vault via Friendbot');
  }
  
  // 3. Load the Vault account to get sequence number
  const vaultAccount = await server.loadAccount(vaultPubKey);
  
  // 4. Build the release transaction
  const tx = new TransactionBuilder(vaultAccount, {
    fee: BASE_FEE,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(Operation.payment({
      destination: receiverAddress,
      asset: Asset.native(),
      amount: amount.toString(),
    }))
    .setTimeout(30)
    .build();
    
  // 5. Sign and submit
  tx.sign(vault);
  
  try {
    const txResult = await server.submitTransaction(tx);
    return txResult.hash;
  } catch (e: any) {
    console.error('Transaction failed:', e.response?.data || e);
    throw new Error('Failed to execute escrow release transaction on the Stellar network.');
  }
}
