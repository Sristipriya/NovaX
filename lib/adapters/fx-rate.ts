// TODO: replace mock with real FX API (Stellar DEX, Coinbase, etc.)
const MOCK_RATES: Record<string, Record<string, number>> = {
  USDC: { INR: 84.2, EUR: 0.92, GBP: 0.79, JPY: 149.5, AUD: 1.53, CAD: 1.36, USD: 1.0 },
  USDT: { INR: 84.1, EUR: 0.92, GBP: 0.79, JPY: 149.4, AUD: 1.53, CAD: 1.36, USD: 1.0 },
  XLM:  { INR: 10.5, EUR: 0.115, GBP: 0.099, JPY: 18.7, AUD: 0.19, CAD: 0.17, USD: 0.125 },
  USD:  { INR: 84.2, EUR: 0.92, GBP: 0.79, JPY: 149.5, AUD: 1.53, CAD: 1.36, USDC: 1.0 },
  EUR:  { INR: 91.5, USD: 1.087, GBP: 0.86, JPY: 162.5, USDC: 1.087 },
  GBP:  { INR: 106.5, USD: 1.265, EUR: 1.163, JPY: 189.0, USDC: 1.265 },
};
export interface FXRate { from: string; to: string; rate: number; timestamp: string; source: string; }
export interface FXRateAdapter {
  getRate(from: string, to: string): Promise<FXRate>;
  convert(amount: number, from: string, to: string): Promise<number>;
  getSupportedCurrencies(): string[];
}
export class FXRateAdapterMock implements FXRateAdapter {
  getRate(from: string, to: string): Promise<FXRate> {
    // TODO: replace with real FX API call
    const rate = MOCK_RATES[from.toUpperCase()]?.[to.toUpperCase()] ?? 1;
    return Promise.resolve({ from, to, rate, timestamp: new Date().toISOString(), source: 'mock' });
  }
  async convert(amount: number, from: string, to: string): Promise<number> {
    const { rate } = await this.getRate(from, to);
    return Math.round(amount * rate * 100) / 100;
  }
  getSupportedCurrencies() { return ['USDC','USDT','XLM','USD','EUR','GBP','INR','JPY','AUD','CAD']; }
}
export const fxRateAdapter: FXRateAdapter = new FXRateAdapterMock();
