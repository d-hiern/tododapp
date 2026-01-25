import { useAnchorProgram } from './useAnchorProgram';
import { useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast'; // Cần cài: npm install react-hot-toast
import { BN } from "@coral-xyz/anchor";
export function useTodoOperations() {
  const { program } = useAnchorProgram();
  const { publicKey } = useWallet();
  const queryClient = useQueryClient();

  // Hàm tính toán địa chỉ PDA cho Todo
  const getTodoPDA = () => {
    if (!publicKey || !program) return null;
    const [pda] = PublicKey.findProgramAddressSync(
      [Buffer.from("todo"), publicKey.toBuffer()], // Seeds từ IDL
      program.programId
    );
    return pda;
  };

  // 1. Hàm tạo Todo
  const initializeTodo = async (content: string) => {
    if (!program || !publicKey) return;
    const todoPDA = getTodoPDA();
    if (!todoPDA) return;

    try {
      const id= new BN(Date.now())
      const tx = await program.methods
        .initialize( content) // Gọi hàm initialize
        .accounts({
          todo: todoPDA,
          authority: publicKey,
          
        })
        .rpc();
      
      console.log("Created sig:", tx);
      toast.success("Đã tạo Todo thành công!");
      queryClient.invalidateQueries({ queryKey: ['todos'] }); // Reload list
    } catch (error: any) {
      console.error(error);
      toast.error("Lỗi: " + error.message);
    }
  };

  // 2. Hàm đánh dấu hoàn thành (Toggle)
  const toggleTodo = async () => {
    if (!program || !publicKey) return;
    const todoPDA = getTodoPDA();
    if (!todoPDA) return;

    try {
      await program.methods
        .toggleComplete()
        .accounts({
            todo: todoPDA,
            authority: publicKey,
        })
        .rpc();
      
      toast.success("Đã cập nhật trạng thái!");
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    } catch (error: any) {
      console.error(error);
      toast.error("Lỗi: " + error.message);
    }
  };

  // 3. Hàm xóa Todo
  const deleteTodo = async () => {
    if (!program || !publicKey) return;
    const todoPDA = getTodoPDA();
    if (!todoPDA) return;

    try {
      await program.methods
        .deleteTodo()
        .accounts({
            todo: todoPDA,
            authority: publicKey,
        })
        .rpc();

      toast.success("Đã xóa Todo!");
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    } catch (error: any) {
      console.error(error);
      toast.error("Lỗi: " + error.message);
    }
  };

  return { initializeTodo, toggleTodo, deleteTodo };
}