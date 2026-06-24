import { Horizon } from '@stellar/stellar-sdk';

// Initialize Horizon server (Testnet)
export const server = new Horizon.Server('https://horizon-testnet.stellar.org');

export async function fetchAccountBalance(publicKey: string): Promise<string> {
  try {
    const account = await server.loadAccount(publicKey);
    // Find XLM balance (native)
    const nativeBalance = account.balances.find((b: any) => b.asset_type === 'native');
    return nativeBalance ? nativeBalance.balance : "0.00";
  } catch (error) {
    console.error("Error fetching account:", error);
    return "0.00";
  }
}

export async function fetchRecentTransactions(publicKey: string) {
  try {
    const payments = await server.payments()
      .forAccount(publicKey)
      .limit(5)
      .order('desc')
      .call();
      
    return payments.records.map((record: any) => {
      return {
        id: record.id,
        amount: record.amount,
        asset: record.asset_type === 'native' ? 'XLM' : record.asset_code,
        created_at: record.created_at,
        isIncoming: record.to === publicKey,
        from: record.from
      };
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}
