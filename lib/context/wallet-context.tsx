'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { isConnected, requestAccess, signTransaction } from '@stellar/freighter-api';
import { Horizon } from '@stellar/stellar-sdk';

interface WalletContextType {
  address: string | null;
  balance: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  refreshBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);

  useEffect(() => {
    const initWallet = async () => {
      const savedAddress = localStorage.getItem('connected_wallet_address');
      if (savedAddress) {
        setAddress(savedAddress);
        fetchBalance(savedAddress);
      } else {
        // Auto-generate intrinsic wallet if not found
        const { Keypair } = await import('@stellar/stellar-sdk');
        const pair = Keypair.random();
        const publicKey = pair.publicKey();
        const secret = pair.secret();
        
        localStorage.setItem('connected_wallet_address', publicKey);
        localStorage.setItem('wallet_secret', secret);
        setAddress(publicKey);
        setBalance('10000.00'); // Optimistic
        
        try {
          await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(publicKey)}`);
          await fetchBalance(publicKey);
        } catch (err) {
          console.warn('Friendbot funding failed:', err);
        }
      }
    };
    initWallet();
  }, []);

  const fetchBalance = async (walletAddress: string) => {
    try {
      const server = new Horizon.Server('https://horizon-testnet.stellar.org');
      const account = await server.loadAccount(walletAddress);
      const xlmBalance = account.balances.find((b) => b.asset_type === 'native');
      if (xlmBalance) {
        setBalance(xlmBalance.balance);
      }
    } catch (e) {
      console.error('Failed to fetch balance', e);
      setBalance('0');
    }
  };

  const connect = async () => {
    try {
      if (await isConnected()) {
        const result = await requestAccess();
        if (result.address) {
          setAddress(result.address);
          localStorage.setItem('connected_wallet_address', result.address);
          await fetchBalance(result.address);
        } else if (result.error) {
          console.error(result.error);
        }
      } else {
        // Dummy Wallet for testing
        const { Keypair } = await import('@stellar/stellar-sdk');
        const pair = Keypair.random();
        const publicKey = pair.publicKey();
        const secret = pair.secret();
        
        localStorage.setItem('connected_wallet_address', publicKey);
        localStorage.setItem('wallet_secret', secret);
        setAddress(publicKey);
        setBalance('10000.00'); // Optimistic
        
        try {
          await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(publicKey)}`);
          await fetchBalance(publicKey);
        } catch (err) {
          console.warn('Friendbot funding failed:', err);
        }
      }
    } catch (e) {
      console.error('Connection failed', e);
    }
  };

  const disconnect = () => {
    setAddress(null);
    setBalance(null);
    localStorage.removeItem('connected_wallet_address');
  };

  const refreshBalance = useCallback(async () => {
    if (address) await fetchBalance(address);
  }, [address]);

  return (
    <WalletContext.Provider value={{ address, balance, connect, disconnect, refreshBalance }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
