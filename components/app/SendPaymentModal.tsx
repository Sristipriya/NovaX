'use client';
import { useState } from 'react';
import { useWallet } from '@/lib/context/wallet-context';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/Input';
import { Horizon, Keypair, TransactionBuilder, Networks, Asset, Operation } from '@stellar/stellar-sdk';
import { Send, CheckCircle, XCircle, ExternalLink } from 'lucide-react';
import { signTransaction } from '@stellar/freighter-api';

export function SendPaymentModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { address, refreshBalance } = useWallet();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<'idle' | 'building' | 'signing' | 'submitting' | 'success' | 'error'>('idle');
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSend = async () => {
    if (!address) return;
    try {
      setStatus('building');
      const server = new Horizon.Server('https://horizon-testnet.stellar.org');
      
      // Load source account
      const sourceAccount = await server.loadAccount(address);
      
      // Build transaction
      const transaction = new TransactionBuilder(sourceAccount, {
        fee: '100',
        networkPassphrase: Networks.TESTNET,
      })
      .addOperation(Operation.payment({
        destination: recipient,
        asset: Asset.native(),
        amount: amount,
      }))
      .setTimeout(30)
      .build();

      setStatus('signing');
      // Request signature from Freighter
      const { signedTxXdr, error } = await signTransaction(transaction.toXDR(), { networkPassphrase: Networks.TESTNET });
      if (error || !signedTxXdr) throw new Error(error || 'Failed to sign');

      setStatus('submitting');
      // Submit to Horizon
      const txToSubmit = TransactionBuilder.fromXDR(signedTxXdr, Networks.TESTNET);
      const response = await server.submitTransaction(txToSubmit);

      setTxHash(response.hash);
      setStatus('success');
      refreshBalance();

    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setErrorMessage(err?.response?.data?.extras?.result_codes?.transaction || err.message || 'Transaction failed');
    }
  };

  const resetAndClose = () => {
    setStatus('idle');
    setRecipient('');
    setAmount('');
    setTxHash(null);
    onClose();
  };

  return (
    <Modal open={isOpen} onClose={resetAndClose} title="Send Testnet XLM">
      <div className="space-y-4 pt-4">
        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <CheckCircle className="text-emerald-400 mb-3" size={48} />
            <h3 className="text-lg font-semibold text-white mb-1">Transaction Successful!</h3>
            <p className="text-sm text-white/60 mb-4">You have successfully sent {amount} XLM.</p>
            <a href={`https://stellar.expert/explorer/testnet/tx/${txHash}`} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-cyan-400 transition-colors">
              View on Stellar Expert <ExternalLink size={14} />
            </a>
          </div>
        ) : status === 'error' ? (
           <div className="flex flex-col items-center justify-center py-6 text-center">
             <XCircle className="text-red-400 mb-3" size={48} />
             <h3 className="text-lg font-semibold text-white mb-1">Transaction Failed</h3>
             <p className="text-sm text-red-400/80 mb-4 bg-red-500/10 p-3 rounded-lg border border-red-500/20 break-all">{errorMessage}</p>
             <Button onClick={() => setStatus('idle')} variant="outline" className="w-full">Try Again</Button>
           </div>
        ) : (
          <>
            {!address && (
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-amber-400 mb-4">
                Please connect your Freighter wallet via the top right menu before sending.
              </div>
            )}
            <Input label="Recipient Address (G...)" value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="GB..." disabled={!address || status !== 'idle'} />
            <Input label="Amount (XLM)" type="number" step="0.1" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" disabled={!address || status !== 'idle'} />
            
            <div className="pt-2">
              <Button 
                onClick={handleSend} 
                disabled={!address || !recipient || !amount || status !== 'idle'} 
                className="w-full"
                loading={status !== 'idle'}
                leftIcon={<Send size={16} />}
              >
                {status === 'building' ? 'Building Tx...' : status === 'signing' ? 'Please Sign in Wallet...' : status === 'submitting' ? 'Submitting to Network...' : 'Send XLM'}
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
