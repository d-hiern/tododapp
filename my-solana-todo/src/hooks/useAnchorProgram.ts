import { useAnchorWallet, useConnection } from '@solana/wallet-adapter-react';
import { AnchorProvider, Program } from '@coral-xyz/anchor'; // Bỏ import Idl
import { PublicKey } from '@solana/web3.js';
import { useMemo } from 'react';
import idl from '@/idl/tododapp.json';
import { Tododapp } from '@/types/tododapp';

// ID của chương trình
const PROGRAM_ID = new PublicKey("Atm8YGyNHHeLAyD1471ck7k7ErkVhw5cmvoi8WYnEkVc");

export const useAnchorProgram = () => {
  const { connection } = useConnection();
  const wallet = useAnchorWallet();

  const provider = useMemo(() => {
    if (!wallet) return null;
    return new AnchorProvider(connection, wallet, {
      preflightCommitment: 'processed',
    });
  }, [connection, wallet]);

  const program = useMemo(() => {
    if (!provider) return null;

    // 1. Xử lý lỗi import JSON của Next.js (bị bọc trong .default)
    const idlObject = (idl as any).default ? (idl as any).default : idl;

    // 2. Khởi tạo Program theo chuẩn Anchor 0.30.1
    // Cú pháp mới: new Program(idl, provider)
    // (Program ID sẽ tự động lấy từ field "address" trong file IDL, hoặc ta truyền đè vào cũng được)
    
    return new Program(
      idlObject, 
      provider
    ) as unknown as Program<Tododapp>;
    
  }, [provider]);

  return { program, provider };
};