'use client';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-[56px] h-[30px]"></div>;

  return (
    <label
      className={`relative m-0 block h-[30px] w-[56px] rounded-full ${theme === 'dark' ? 'bg-[#3C50E0]' : 'bg-[#E2E8F0]'} cursor-pointer transition-colors duration-200`}
    >
      <input
        type="checkbox"
        className="absolute top-0 z-50 m-0 h-full w-full cursor-pointer opacity-0"
        onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />
      <div
        className={`absolute top-1/2 left-[3px] flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 ease-linear ${
          theme === 'dark' ? 'translate-x-[26px]' : 'translate-x-0'
        }`}
      >
        {theme === 'dark' ? <Moon size={14} className="text-[#3C50E0]" /> : <Sun size={14} className="text-[#8A99AF]" />}
      </div>
    </label>
  );
}