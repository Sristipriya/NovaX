import { StellarToml } from '@stellar/stellar-sdk';

export interface AnchorInfo { 
  name: string; 
  home_domain: string; 
  supported_assets: string[]; 
  supported_currencies: string[]; 
  deposit_enabled: boolean; 
  withdraw_enabled: boolean; 
  status: 'connected'|'not_connected'|'coming_soon'; 
}

export interface AnchorAdapter {
  getAnchorInfo(): Promise<AnchorInfo[]>;
}

export class AnchorAdapterImpl implements AnchorAdapter {
  async getAnchorInfo(): Promise<AnchorInfo[]> {
    const anchors = [
      { name: 'Stellar Test Anchor', domain: 'testanchor.stellar.org' },
    ];
    
    const results: AnchorInfo[] = [];
    
    for (const anchor of anchors) {
      try {
        const toml = await StellarToml.Resolver.resolve(anchor.domain);
        const currencies = toml.CURRENCIES || [];
        
        const supported_assets = currencies.map((c: any) => c.code).filter(Boolean);
        
        results.push({
          name: anchor.name,
          home_domain: anchor.domain,
          supported_assets,
          supported_currencies: ['USD', 'EUR'], // typically handled by SEP-24 /info endpoint, keeping static for now
          deposit_enabled: !!toml.TRANSFER_SERVER_SEP0024,
          withdraw_enabled: !!toml.TRANSFER_SERVER_SEP0024,
          status: 'connected'
        });
      } catch (err) {
        console.error('Failed to load anchor:', anchor.domain, err);
        results.push({
          name: anchor.name,
          home_domain: anchor.domain,
          supported_assets: [],
          supported_currencies: [],
          deposit_enabled: false,
          withdraw_enabled: false,
          status: 'not_connected'
        });
      }
    }
    
    // Add MoneyGram as coming soon
    results.push({ 
      name: 'MoneyGram Access', 
      home_domain: 'moneygram.com', 
      supported_assets: ['USDC'], 
      supported_currencies: ['USD','INR','MXN','PHP'], 
      deposit_enabled: true, 
      withdraw_enabled: true, 
      status: 'coming_soon' 
    });

    return results;
  }
}
export const anchorAdapter: AnchorAdapter = new AnchorAdapterImpl();
