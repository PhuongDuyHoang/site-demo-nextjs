'use client';
import { useEffect, useState } from 'react';

export default function SyncWooClient() {
  const [orders, setOrders] = useState<any[]>([]);
  const [syncing, setSyncing] = useState(false);

  const fetchOrders = async () => {
    const res = await fetch('/api/woo/sync');
    if (res.ok) {
      const data = await res.json();
      setOrders(data.orders);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleSync = async () => {
    setSyncing(true);
    const res = await fetch('/api/woo/sync', { method: 'POST' });
    if (res.ok) {
      alert('Đồng bộ thành công!');
      fetchOrders();
    }
    setSyncing(false);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black dark:text-white">Đồng bộ WooCommerce</h1>
        <button onClick={handleSync} disabled={syncing} className="flex items-center gap-2 rounded bg-[#3C50E0] py-2 px-4.5 font-medium text-white hover:bg-opacity-80 transition-all disabled:opacity-50">
          {syncing ? 'Đang đồng bộ...' : 'Đồng bộ đơn hàng mới'}
        </button>
      </div>
      <div className="rounded-sm border border-[#E2E8F0] bg-white px-5 pt-6 pb-2.5 shadow-[0px_8px_13px_-3px_rgba(0,0,0,0.07)] dark:border-[#2E3A47] dark:bg-[#24303F] sm:px-7.5 xl:pb-1">
        <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">Danh sách đơn hàng</h4>
        <table className="min-w-full text-left">
          <thead>
            <tr className="bg-[#F9FAFB] text-left dark:bg-[#313D4A]">
              <th className="py-4 px-4 font-medium text-black dark:text-white">Mã đơn</th>
              <th className="py-4 px-4 font-medium text-black dark:text-white">Trạng thái</th>
              <th className="py-4 px-4 font-medium text-black dark:text-white">Người đồng bộ</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (<tr key={o.id} className="border-b border-[#E2E8F0] dark:border-[#2E3A47] hover:bg-gray-50 dark:hover:bg-slate-800/20"><td className="py-5 px-4 font-medium text-black dark:text-white">#{o.orderId}</td><td className="py-5 px-4 text-[#64748B] dark:text-[#AEB7C0]">{o.data.status}</td><td className="py-5 px-4 text-[#64748B] dark:text-[#AEB7C0]">{o.user?.name}</td></tr>))}
            {orders.length === 0 && (<tr><td colSpan={3} className="text-center py-5 text-[#8A99AF]">Chưa có đơn hàng nào được đồng bộ.</td></tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}