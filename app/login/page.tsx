'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { loginAction } from '@/services/authAction';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const res = await loginAction(formData);
    
    if (res.success) router.push('/');
    else {
      setError(res.error || 'Đăng nhập thất bại');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#1a222c] w-full p-4 transition-colors duration-300">
      <div className="bg-white dark:bg-[#24303F] p-8 rounded-sm border border-slate-200 dark:border-slate-700 shadow-sm w-full max-w-md transition-colors duration-300">
        <h2 className="text-3xl font-bold text-center mb-6 text-slate-800 dark:text-white">Đăng Nhập ERP</h2>
        {error && <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-sm mb-4 text-sm border border-red-200 dark:border-red-800">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
            <input type="email" name="email" required className="w-full px-4 py-3 rounded-sm border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-white focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
          </div>
          <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Mật khẩu</label>
            <input type="password" name="password" required className="w-full px-4 py-3 rounded-sm border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-white focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-sm hover:bg-blue-700 transition-colors mt-2">Vào hệ thống</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">Chưa có tài khoản? <Link href="/register" className="text-blue-600 dark:text-blue-400 hover:underline">Đăng ký ngay</Link></p>
      </div>
    </div>
  );
}