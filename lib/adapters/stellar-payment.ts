// TODO: replace mock with real Stellar Soroban contract calls
export interface StellarPaymentResult {
  tx_hash: string; status: 'pending' | 'confirmed' | 'failed';
  ledger?: number; fee_charged?: string;
}
export interface StellarPaymentParams {
  from_address: string; to_address: string; asset: string; amount: number; memo?: string;
}
export interface StellarPaymentAdapter {
  sendPayment(params: StellarPaymentParams): Promise<StellarPaymentResult>;
  getTransactionStatus(tx_hash: string): Promise<StellarPaymentResult>;
}
function mockHash() {
  return Array.from({length:64},()=>'abcdef0123456789'[Math.floor(Math.random()*16)]).join('');
}
export class StellarPaymentAdapterMock implements StellarPaymentAdapter {
  async sendPayment(params: StellarPaymentParams): Promise<StellarPaymentResult> {
    // TODO: integrate real Soroban contract call here
    console.log('[StellarPaymentAdapterMock] sendPayment', params);
    await new Promise(r => setTimeout(r, 800));
    return { tx_hash: mockHash(), status: 'confirmed', ledger: 50000000 + Math.floor(Math.random()*1000000), fee_charged: '0.00001' };
  }
  async getTransactionStatus(tx_hash: string): Promise<StellarPaymentResult> {
    // TODO: query real Stellar Horizon API here
    return { tx_hash, status: 'confirmed', ledger: 50000000 + Math.floor(Math.random()*1000000) };
  }
}
export const stellarPaymentAdapter: StellarPaymentAdapter = new StellarPaymentAdapterMock();
