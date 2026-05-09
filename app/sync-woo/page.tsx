import DashboardLayout from '@/components/layout/DashboardLayout';
import SyncWooClient from './SyncWooClient';

export default function SyncWooPage() {
  return (
    <DashboardLayout>
      <SyncWooClient />
    </DashboardLayout>
  );
}