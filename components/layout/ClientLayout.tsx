'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { logoutAction } from '@/services/authAction';
import ThemeToggle from './ThemeToggle';
import { LayoutDashboard, Users, ShoppingCart, LogOut, Menu, ArrowLeft } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children, user, isAdmin }: { children: React.ReactNode, user: any, isAdmin: boolean }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarDesktopOpen, setSidebarDesktopOpen] = useState(true);
  const pathname = usePathname();

  // Tự động đóng Sidebar trên Mobile khi chuyển trang (Bấm chọn Menu xong thu gọn lại)
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Tự động reset trạng thái khi kéo thu hẹp/mở rộng màn hình cửa sổ trình duyệt
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F1F5F9] dark:bg-[#1A222C] font-sans text-base">
      {/* Màng đen che nền khi mở Sidebar trên Mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`group absolute left-0 top-0 z-50 flex h-screen flex-col overflow-hidden bg-white dark:bg-[#1C2434] border-r border-[#E2E8F0] dark:border-none duration-200 ease-linear shrink-0 transition-all ${
          sidebarOpen ? 'translate-x-0 w-[290px]' : '-translate-x-full w-[290px]'
        } lg:static lg:translate-x-0 ${
          sidebarDesktopOpen ? 'lg:w-[290px]' : 'lg:w-[80px] lg:hover:w-[290px]'
        }`}
      >
        {/* Bọc wrapper width cứng để chữ không bị rớt dòng khi animation thu gọn */}
        <div className="w-[290px] flex flex-col h-full">
          <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5 pt-8 pb-6">
            <Link href="/" className="flex items-center gap-3 text-2xl font-bold text-black dark:text-white tracking-wide">
              <LayoutDashboard className="text-[#3C50E0] shrink-0" size={32} />
              <span className={`duration-200 ${sidebarDesktopOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>TailAdmin</span>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="block lg:hidden text-[#8A99AF] hover:text-black dark:hover:text-white">
              <ArrowLeft size={24} />
            </button>
          </div>
          
          <div className="no-scrollbar flex flex-col overflow-y-auto duration-200 ease-linear">
            <nav className={`mt-5 py-4 px-4 lg:mt-9 duration-200 ${sidebarDesktopOpen ? 'lg:px-6' : 'lg:px-4 lg:group-hover:px-6'}`}>
              <div>
                <h3 className={`mb-4 ml-4 text-sm font-semibold text-[#8A99AF] duration-200 ${sidebarDesktopOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>MENU</h3>
                <ul className="mb-6 flex flex-col gap-1.5">
                  <li>
                    <Link href="/" onClick={() => setSidebarOpen(false)} className={`relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium duration-200 ease-in-out hover:bg-[#F1F5F9] dark:hover:bg-[#333A48] hover:text-[#3C50E0] dark:hover:text-[#3C50E0] ${pathname === '/' ? 'bg-[#F1F5F9] dark:bg-[#333A48] text-[#3C50E0] dark:text-[#3C50E0]' : 'text-[#1C2434] dark:text-[#DEE4EE]'}`}>
                      <LayoutDashboard size={18} className="shrink-0" />
                      <span className={`duration-200 ${sidebarDesktopOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>Bảng điều khiển</span>
                    </Link>
                  </li>
                  {isAdmin && (
                    <li>
                      <Link href="/manage-users" onClick={() => setSidebarOpen(false)} className={`relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium duration-200 ease-in-out hover:bg-[#F1F5F9] dark:hover:bg-[#333A48] hover:text-[#3C50E0] dark:hover:text-[#3C50E0] ${pathname.startsWith('/manage-users') ? 'bg-[#F1F5F9] dark:bg-[#333A48] text-[#3C50E0] dark:text-[#3C50E0]' : 'text-[#1C2434] dark:text-[#DEE4EE]'}`}>
                        <Users size={18} className="shrink-0" />
                        <span className={`duration-200 ${sidebarDesktopOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>Quản lý nhân viên</span>
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link href="/sync-woo" onClick={() => setSidebarOpen(false)} className={`relative flex items-center gap-2.5 rounded-sm py-2 px-4 font-medium duration-200 ease-in-out hover:bg-[#F1F5F9] dark:hover:bg-[#333A48] hover:text-[#3C50E0] dark:hover:text-[#3C50E0] ${pathname.startsWith('/sync-woo') ? 'bg-[#F1F5F9] dark:bg-[#333A48] text-[#3C50E0] dark:text-[#3C50E0]' : 'text-[#1C2434] dark:text-[#DEE4EE]'}`}>
                      <ShoppingCart size={18} className="shrink-0" />
                      <span className={`duration-200 ${sidebarDesktopOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>Đồng bộ Woo</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        {/* Header */}
        <header className="sticky top-0 z-30 flex w-full bg-white border-b border-[#E2E8F0] dark:bg-[#24303F] dark:border-[#2E3A47] transition-colors duration-200">
          <div className="flex flex-grow items-center justify-between px-4 py-4.5 md:px-6 2xl:px-11">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.innerWidth >= 1024) setSidebarDesktopOpen(!sidebarDesktopOpen);
                  else setSidebarOpen(!sidebarOpen);
                }}
                className="z-50 block rounded-sm border border-[#E2E8F0] bg-white p-1.5 shadow-sm dark:border-[#2E3A47] dark:bg-[#24303F] text-black dark:text-white"
              >
                <Menu size={24} />
              </button>
            </div>
            <div className="flex items-center gap-3 2x:gap-7">
              <ul className="flex items-center gap-2 2x:gap-4">
                <ThemeToggle />
              </ul>
              <div className="relative flex items-center gap-4 border-l border-[#E2E8F0] dark:border-[#2E3A47] pl-6">
                <span className="hidden text-right lg:block">
                  <span className="block text-sm font-medium text-black dark:text-white">{user?.name}</span>
                  <span className="block text-xs text-[#8A99AF] font-medium">{user?.role}</span>
                </span>
                <form action={logoutAction}>
                  <button type="submit" className="flex items-center gap-2 text-sm font-medium text-[#8A99AF] hover:text-[#3C50E0] transition-colors ml-2" title="Đăng xuất">
                    <LogOut size={22} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main>
          <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}