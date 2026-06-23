import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'NovaX — Financial OS on Stellar',
  description: 'Smart invoices, milestone escrow, payout splits, and FX reporting — all settled on Stellar.',
  keywords: ['Stellar', 'invoicing', 'escrow', 'freelancer', 'USDC', 'financial OS'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-navy-950 text-white antialiased font-body">
        {children}
      </body>
    </html>
  );
}
