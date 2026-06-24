import { Horizon, Keypair, TransactionBuilder, Networks, Asset, Operation } from '@stellar/stellar-sdk';

export interface StellarPaymentResult {
  tx_hash: string; 
  status: 'pending' | 'confirmed' | 'failed';
  ledger?: number; 
  fee_charged?: string;
}

export interface StellarPaymentParams {
  from_address: string; 
  to_address: string; 
  asset: string; 
  amount: number; 
  memo?: string;
}

export interface StellarPaymentAdapter {
  sendPayment(params: StellarPaymentParams, secretKey?: string): Promise<StellarPaymentResult>;
  getTransactionStatus(tx_hash: string): Promise<StellarPaymentResult>;
}

export class StellarPaymentAdapterImpl implements StellarPaymentAdapter {
  private server = new Horizon.Server('https://horizon-testnet.stellar.org');

  async sendPayment(params: StellarPaymentParams, secretKey?: string): Promise<StellarPaymentResult> {
    if (!secretKey) {
      return { tx_hash: 'simulated_' + Date.now().toString(), status: 'confirmed', ledger: 1000000 };
    }

    try {
      const sourceKeypair = Keypair.fromSecret(secretKey);
      const sourceAccount = await this.server.loadAccount(sourceKeypair.publicKey());
      
      const asset = params.asset.toUpperCase() === 'XLM' ? Asset.native() : new Asset(params.asset, 'GBVOL67TMUQBGL4TZYNMY3ZQ5WGQYFPFD5VJRWXR72VA33VFNL225PL5');
      
      let txBuilder = new TransactionBuilder(sourceAccount, {
        fee: (await this.server.fetchBaseFee()).toString(),
        networkPassphrase: Networks.TESTNET
      })
      .addOperation(Operation.payment({
        destination: params.to_address,
        asset: asset,
        amount: params.amount.toString()
      }))
      .setTimeout(30);

      const tx = txBuilder.build();
      tx.sign(sourceKeypair);

      const response = await this.server.submitTransaction(tx);

      return { 
        tx_hash: response.hash, 
        status: 'confirmed', 
        ledger: response.ledger as number | undefined
      };
    } catch (e) {
      console.error('Stellar payment failed', e);
      return { tx_hash: '', status: 'failed' };
    }
  }

  async getTransactionStatus(tx_hash: string): Promise<StellarPaymentResult> {
    if (tx_hash.startsWith('simulated_')) return { tx_hash, status: 'confirmed', ledger: 1000000 };
    
    try {
      const tx = await this.server.transactions().transaction(tx_hash).call();
      return { 
        tx_hash: tx.hash, 
        status: tx.successful ? 'confirmed' : 'failed', 
        ledger: (tx as any).ledger_attr as number | undefined
      };
    } catch (e) {
      return { tx_hash, status: 'pending' };
    }
  }
}

export const stellarPaymentAdapter: StellarPaymentAdapter = new StellarPaymentAdapterImpl();
