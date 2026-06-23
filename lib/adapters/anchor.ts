// TODO: replace with real SEP-6/SEP-24 anchor integration
export interface AnchorInfo { name: string; home_domain: string; supported_assets: string[]; supported_currencies: string[]; deposit_enabled: boolean; withdraw_enabled: boolean; status: 'connected'|'not_connected'|'coming_soon'; }
export interface AnchorAdapter {
  getAnchorInfo(): Promise<AnchorInfo[]>;
}
export class AnchorAdapterMock implements AnchorAdapter {
  async getAnchorInfo(): Promise<AnchorInfo[]> {
    // TODO: fetch real anchor info via SEP-1 stellar.toml
    return [
      { name: 'MoneyGram Access', home_domain: 'moneygram.com', supported_assets: ['USDC'], supported_currencies: ['USD','INR','MXN','PHP'], deposit_enabled: true, withdraw_enabled: true, status: 'coming_soon' },
      { name: 'Stellar Anchor (Demo)', home_domain: 'testanchor.stellar.org', supported_assets: ['USDC','SRT'], supported_currencies: ['USD'], deposit_enabled: true, withdraw_enabled: true, status: 'coming_soon' },
    ];
  }
}
export const anchorAdapter: AnchorAdapter = new AnchorAdapterMock();
