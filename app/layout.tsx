import type { Metadata } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { WalletProvider } from '@/lib/context/wallet-context';
import { Analytics } from '@vercel/analytics/react';
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'NovaX — Financial OS',
  description: 'Smart invoices, milestone escrow, payout splits, and FX reporting.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(spaceGrotesk.variable, plusJakarta.variable, inter.variable, "font-sans")} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-body selection:bg-primary/30">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <WalletProvider>
            {children}
            <Analytics />
          </WalletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
