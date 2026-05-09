'use client';
import { useEffect, useState } from 'react';

export default function ManageUsersClient() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const res = await fetch('/api/users/manage');
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users);
    }
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleAction = async (targetUserId: number, action: string) => {
    if (action === 'DELETE' && !confirm('Bạn có chắc chắn muốn xoá user này?')) return;
    
    const res = await fetch('/api/users/manage', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetUserId, action })
    });
    if (res.ok) fetchUsers();
    else alert('Có lỗi xảy ra!');
  };

  return (
    <>
      {loading ? <p>Đang tải...</p> : (
        <div className="rounded-sm border border-[#E2E8F0] bg-white px-5 pt-6 pb-2.5 shadow-[0px_8px_13px_-3px_rgba(0,0,0,0.07)] dark:border-[#2E3A47] dark:bg-[#24303F] sm:px-7.5 xl:pb-1">
          <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">Quản lý Nhân Viên</h4>
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] text-left dark:bg-[#313D4A]">
                <th className="py-4 px-4 font-medium text-black dark:text-white">Tên</th>
                <th className="py-4 px-4 font-medium text-black dark:text-white">Email</th>
                <th className="py-4 px-4 font-medium text-black dark:text-white">Trạng thái</th>
                <th className="py-4 px-4 font-medium text-black dark:text-white">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-[#E2E8F0] dark:border-[#2E3A47] hover:bg-gray-50 dark:hover:bg-slate-800/20">
                  <td className="py-5 px-4 font-medium text-black dark:text-white">{u.name}</td>
                  <td className="py-5 px-4 text-[#64748B] dark:text-[#AEB7C0]">{u.email}</td>
                  <td className="py-5 px-4"><span className={`inline-flex rounded-full py-1 px-3 text-sm font-medium ${u.status === 'APPROVED' ? 'bg-[#219653]/10 text-[#219653]' : 'bg-[#FFA70B]/10 text-[#FFA70B]'}`}>{u.status}</span></td>
                  <td className="py-5 px-4 space-x-3">{u.status === 'PENDING' && <button onClick={() => handleAction(u.id, 'APPROVE')} className="text-[#3C50E0] hover:underline text-sm font-medium">Duyệt</button>}<button onClick={() => handleAction(u.id, 'DELETE')} className="text-[#D34053] hover:underline text-sm font-medium">Xóa</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}