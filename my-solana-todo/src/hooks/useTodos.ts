import { useQuery } from '@tanstack/react-query';
import { useAnchorProgram } from './useAnchorProgram';
import { useWallet } from '@solana/wallet-adapter-react';

export function useTodos() {
  const { program } = useAnchorProgram();
  const { publicKey } = useWallet();

  return useQuery({
    queryKey: ['todos', publicKey?.toString()],
    queryFn: async () => {
      if (!program || !publicKey) return [];

      try {
        // Fetch tất cả account 'todo' nhưng chỉ lấy cái nào có authority là user hiện tại
        const todos = await program.account.todo.all([
          {
            memcmp: {
              offset: 8, // Bỏ qua 8 byte Discriminator
              bytes: publicKey.toBase58(), // So sánh field 'authority'
            },
          },
        ]);

        // Map dữ liệu cho sạch đẹp
        return todos.map((item) => ({
          publicKey: item.publicKey,
          ...item.account,
        }));
      } catch (error) {
        console.error("Lỗi fetch todos:", error);
        return [];
      }
    },
    enabled: !!program && !!publicKey, // Chỉ chạy khi đã nối ví
  });
}