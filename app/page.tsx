import DashboardLayout from '@/components/layout/DashboardLayout';
import { Users, Eye, ShoppingCart } from 'lucide-react';

export default function DashboardHome() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 2xl:gap-7.5 mb-6">
        {/* Views */}
        <div className="rounded-sm border border-[#E2E8F0] bg-white py-6 px-7.5 shadow-[0px_8px_13px_-3px_rgba(0,0,0,0.07)] dark:border-[#2E3A47] dark:bg-[#24303F]">
          <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-[#EFF2F7] dark:bg-meta-4 dark:bg-[#313D4A]">
            <Eye className="text-[#3C50E0]" size={22} />
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <h4 className="text-title-md font-bold text-black dark:text-white text-2xl">3.456K</h4>
              <span className="text-sm font-medium text-[#8A99AF]">Lượt truy cập</span>
            </div>
          </div>
        </div>

        {/* Users */}
        <div className="rounded-sm border border-[#E2E8F0] bg-white py-6 px-7.5 shadow-[0px_8px_13px_-3px_rgba(0,0,0,0.07)] dark:border-[#2E3A47] dark:bg-[#24303F]">
          <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-[#EFF2F7] dark:bg-[#313D4A]">
            <Users className="text-[#3C50E0]" size={22} />
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <h4 className="text-title-md font-bold text-black dark:text-white text-2xl">45.2K</h4>
              <span className="text-sm font-medium text-[#8A99AF]">Tổng nhân viên</span>
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="rounded-sm border border-[#E2E8F0] bg-white py-6 px-7.5 shadow-[0px_8px_13px_-3px_rgba(0,0,0,0.07)] dark:border-[#2E3A47] dark:bg-[#24303F]">
          <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-[#EFF2F7] dark:bg-[#313D4A]">
            <ShoppingCart className="text-[#3C50E0]" size={22} />
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <h4 className="text-title-md font-bold text-black dark:text-white text-2xl">10.000</h4>
              <span className="text-sm font-medium text-[#8A99AF]">Đơn hàng mới</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-sm border border-[#E2E8F0] bg-white p-6 shadow-[0px_8px_13px_-3px_rgba(0,0,0,0.07)] dark:border-[#2E3A47] dark:bg-[#24303F]">
        <h4 className="mb-2 text-xl font-bold text-black dark:text-white">Bảng điều khiển ERP</h4>
        <p className="text-[#8A99AF] font-medium">Chào mừng bạn quay lại hệ thống quản trị. Giao diện đã được tối ưu chuẩn TailAdmin 100%!</p>
      </div>
    </DashboardLayout>
  );
}