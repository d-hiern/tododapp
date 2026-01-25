'use client';
import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { useTodoOperations } from '@/hooks/useTodoOperations';
import { WalletButton } from '@/components/ui/WalletButton';
import { Toaster } from 'react-hot-toast';

export default function Home() {
  const { data: todos, isLoading } = useTodos();
  const { initializeTodo, toggleTodo, deleteTodo } = useTodoOperations();
  const [content, setContent] = useState('');

  // Kiểm tra xem user đã có todo chưa (Do logic contract chỉ cho phép 1 todo)
  const hasTodo = todos && todos.length > 0;
  const myTodo = hasTodo ? todos[0] : null;

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8 flex flex-col items-center">
      <Toaster position="bottom-right" />
      
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Solana Todo
          </h1>
          <WalletButton />
        </div>

        {/* Form tạo Todo mới */}
        {!hasTodo && !isLoading && (
          <div className="flex gap-2 mb-8">
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập việc cần làm..."
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={() => initializeTodo(content)}
              disabled={!content}
              className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded font-medium transition-colors disabled:opacity-50"
            >
              Thêm
            </button>
          </div>
        )}

        {/* Danh sách Todo */}
        {isLoading ? (
          <div className="text-center text-gray-500">Đang tải dữ liệu...</div>
        ) : (
          <div className="space-y-4">
            {myTodo && (
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={myTodo.completed}
                    onChange={() => toggleTodo()}
                    className="w-5 h-5 accent-purple-500 cursor-pointer"
                  />
                  <span className={`${myTodo.completed ? 'line-through text-gray-500' : ''}`}>
                    {myTodo.content}
                  </span>
                </div>
                
                <button
                  onClick={() => deleteTodo()}
                  className="text-red-400 hover:text-red-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Xóa
                </button>
              </div>
            )}
            
            {!hasTodo && !isLoading && (
              <p className="text-center text-gray-500 italic">Bạn chưa có ghi chú nào.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}