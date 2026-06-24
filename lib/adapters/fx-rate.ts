// Implemented FX API using Frankfurter and CoinGecko
export interface FXRate { from: string; to: string; rate: number; timestamp: string; source: string; }
export interface FXRateAdapter {
  getRate(from: string, to: string): Promise<FXRate>;
  convert(amount: number, from: string, to: string): Promise<number>;
  getSupportedCurrencies(): string[];
}

const CACHE_TTL = 60 * 60 * 1000; // 1 hour
let ratesCache: Record<string, Record<string, {rate: number; ts: number}>> = {};

export class FXRateAdapterImpl implements FXRateAdapter {
  private async fetchFiatRates(base: string): Promise<Record<string, number>> {
    try {
      const res = await fetch(`https://api.frankfurter.app/latest?from=${base}`);
      if (!res.ok) return {};
      const data = await res.json();
      return data.rates;
    } catch {
      return {};
    }
  }
  private async fetchCryptoRates(): Promise<Record<string, number>> {
    try {
      const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=stellar,usd-coin,tether&vs_currencies=usd');
      if (!res.ok) return {};
      const data = await res.json();
      return {
        XLM: data.stellar?.usd ?? 0.1,
        USDC: data['usd-coin']?.usd ?? 1.0,
        USDT: data.tether?.usd ?? 1.0
      };
    } catch {
      return {};
    }
  }

  async getRate(from: string, to: string): Promise<FXRate> {
    from = from.toUpperCase();
    to = to.toUpperCase();
    if (from === to) return { from, to, rate: 1, timestamp: new Date().toISOString(), source: 'direct' };

    const now = Date.now();
    if (ratesCache[from]?.[to] && now - ratesCache[from][to].ts < CACHE_TTL) {
      return { from, to, rate: ratesCache[from][to].rate, timestamp: new Date(ratesCache[from][to].ts).toISOString(), source: 'cache' };
    }

    const MOCK_RATES: Record<string, Record<string, number>> = {
      USDC: { INR: 84.2, EUR: 0.92, GBP: 0.79, JPY: 149.5, AUD: 1.53, CAD: 1.36, USD: 1.0 },
      USDT: { INR: 84.1, EUR: 0.92, GBP: 0.79, JPY: 149.4, AUD: 1.53, CAD: 1.36, USD: 1.0 },
      XLM:  { INR: 10.5, EUR: 0.115, GBP: 0.099, JPY: 18.7, AUD: 0.19, CAD: 0.17, USD: 0.125 },
      USD:  { INR: 84.2, EUR: 0.92, GBP: 0.79, JPY: 149.5, AUD: 1.53, CAD: 1.36, USDC: 1.0 },
      EUR:  { INR: 91.5, USD: 1.087, GBP: 0.86, JPY: 162.5, USDC: 1.087 },
      GBP:  { INR: 106.5, USD: 1.265, EUR: 1.163, JPY: 189.0, USDC: 1.265 },
    };

    let rate = 1;
    let source = 'api';
    try {
       let fromUSD = 1; let toUSD = 1;
       const cryptos = await this.fetchCryptoRates();
       const fiat = await this.fetchFiatRates('USD');
       
       if (cryptos[from]) fromUSD = cryptos[from];
       else if (from !== 'USD') {
          if (fiat[from]) fromUSD = 1 / fiat[from];
       }
       if (cryptos[to]) toUSD = cryptos[to];
       else if (to !== 'USD') {
          if (fiat[to]) toUSD = 1 / fiat[to];
       }
       rate = fromUSD / toUSD;
       if (!rate || !isFinite(rate)) throw new Error('invalid rate');
    } catch {
       rate = MOCK_RATES[from]?.[to] ?? 1;
       source = 'mock_fallback';
    }

    if (!ratesCache[from]) ratesCache[from] = {};
    ratesCache[from][to] = { rate, ts: now };

    return { from, to, rate, timestamp: new Date(now).toISOString(), source };
  }
  
  async convert(amount: number, from: string, to: string): Promise<number> {
    const { rate } = await this.getRate(from, to);
    return Math.round(amount * rate * 100) / 100;
  }
  
  getSupportedCurrencies() { return ['USDC','USDT','XLM','USD','EUR','GBP','INR','JPY','AUD','CAD']; }
}
export const fxRateAdapter: FXRateAdapter = new FXRateAdapterImpl();
