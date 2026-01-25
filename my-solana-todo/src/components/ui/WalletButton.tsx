'use client';
import dynamic from 'next/dynamic';

// Fix lỗi Hydration của Next.js với nút ví
const WalletMultiButton = dynamic(
    () => import('@solana/wallet-adapter-react-ui').then((mod) => mod.WalletMultiButton),
    { ssr: false }
);

export const WalletButton = () => {
    return <WalletMultiButton />;
};