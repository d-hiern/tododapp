'use client';

import { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
// 👇 1. IMPORT HAI MÓN NÀY
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import '@solana/wallet-adapter-react-ui/styles.css';

// 👇 2. KHỞI TẠO CLIENT (Ở ngoài component để không bị reset khi re-render)
const queryClient = new QueryClient();

export function SolanaProvider({ children }: { children: React.ReactNode }) {
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.devnet.solana.com";

  const wallets = useMemo(
    () => [new PhantomWalletAdapter(), new SolflareWalletAdapter()],
    [network]
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          {/* 👇 3. BỌC QueryClientProvider Ở ĐÂY */}
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
          {/* 👆 KẾT THÚC BỌC */}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}