// src/hooks/useTodoQuery.ts
import { useQuery } from '@tanstack/react-query';
import { useAnchorProgram } from './useAnchorProgram';
import { useWallet } from '@solana/wallet-adapter-react';

export const useTodos = () => {
  const { program } = useAnchorProgram();
  const { publicKey } = useWallet();

  return useQuery({
    queryKey: ['todos', publicKey?.toString()],
    queryFn: async () => {
      if (!program || !publicKey) return [];

      try {
        // GIẢI PHÁP TỐI ƯU HÓA READING SIZE:
        // Thay vì fetch all(), chúng ta dùng filter.
        // Giả sử trong Smart Contract, struct TodoAccount có trường `author: Pubkey`
        // nằm ở offset 8 (sau 8 byte discriminator).
    
        const todos = await program.account.todo.all([
          {
            memcmp: {
              offset: 8, // Bỏ qua 8 byte discriminator của Anchor
              bytes: publicKey.toBase58(), // Chỉ lấy todo của user hiện tại
            },
          },
        ]);

        // Xử lý Deserialization thủ công nếu cần (thường Anchor lo việc này)
        // Nhưng nếu data bị lỗi, ta map lại để UI không crash
        return todos.map((item) => ({
          publicKey: item.publicKey,
          ...item.account,
        })).sort((a, b) => b.timestamp - a.timestamp); // Sort mới nhất

      } catch (error) {
        console.error("Lỗi fetch data hoặc deserialization:", error);
        // Trả về mảng rỗng hoặc throw error tùy strategy
        return [];
      }
    },
    enabled: !!program && !!publicKey, // Chỉ chạy khi đã kết nối ví
    staleTime: 60000, // Cache dữ liệu trong 1 phút
  });
};