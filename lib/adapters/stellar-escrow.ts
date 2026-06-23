// TODO: replace mock with real Soroban escrow contract
export interface EscrowAccount {
  escrow_address: string; invoice_id: string; asset: string;
  total_amount: number; funded_amount: number; released_amount: number;
  status: 'unfunded'|'funded'|'partially_released'|'fully_released'|'disputed';
}
export interface EscrowReleaseResult {
  tx_hash: string; milestone_id: string; amount_released: number; status: 'confirmed'|'failed';
}
export interface StellarEscrowAdapter {
  createEscrow(invoice_id: string, asset: string, amount: number): Promise<EscrowAccount>;
  fundEscrow(escrow_address: string, amount: number): Promise<{tx_hash: string}>;
  releaseMilestone(escrow_address: string, milestone_id: string, amount: number): Promise<EscrowReleaseResult>;
  disputeEscrow(escrow_address: string, reason: string): Promise<{tx_hash: string}>;
  getEscrowStatus(escrow_address: string): Promise<EscrowAccount>;
}
function mockAddr() { return 'G'+Array.from({length:55},()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[Math.floor(Math.random()*32)]).join(''); }
function mockHash() { return Array.from({length:64},()=>'abcdef0123456789'[Math.floor(Math.random()*16)]).join(''); }
export class StellarEscrowAdapterMock implements StellarEscrowAdapter {
  private escrows = new Map<string, EscrowAccount>();
  async createEscrow(invoice_id: string, asset: string, amount: number): Promise<EscrowAccount> {
    // TODO: deploy real Soroban escrow contract here
    const a: EscrowAccount = { escrow_address: mockAddr(), invoice_id, asset, total_amount: amount, funded_amount: 0, released_amount: 0, status: 'unfunded' };
    this.escrows.set(a.escrow_address, a); return a;
  }
  async fundEscrow(escrow_address: string, amount: number) {
    // TODO: call real Stellar payment to escrow contract
    const e = this.escrows.get(escrow_address);
    if (e) { e.funded_amount += amount; e.status = 'funded'; }
    return { tx_hash: mockHash() };
  }
  async releaseMilestone(escrow_address: string, milestone_id: string, amount: number): Promise<EscrowReleaseResult> {
    // TODO: invoke Soroban release_milestone function
    const e = this.escrows.get(escrow_address);
    if (e) { e.released_amount += amount; e.status = e.released_amount >= e.total_amount ? 'fully_released' : 'partially_released'; }
    return { tx_hash: mockHash(), milestone_id, amount_released: amount, status: 'confirmed' };
  }
  async disputeEscrow(escrow_address: string, reason: string) {
    // TODO: invoke Soroban dispute function
    console.log('[mock] dispute', escrow_address, reason);
    const e = this.escrows.get(escrow_address); if (e) e.status = 'disputed';
    return { tx_hash: mockHash() };
  }
  async getEscrowStatus(escrow_address: string): Promise<EscrowAccount> {
    // TODO: query real Soroban contract state
    const e = this.escrows.get(escrow_address); if (!e) throw new Error('Escrow not found');
    return e;
  }
}
export const stellarEscrowAdapter: StellarEscrowAdapter = new StellarEscrowAdapterMock();
