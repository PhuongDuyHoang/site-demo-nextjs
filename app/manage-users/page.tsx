import DashboardLayout from '@/components/layout/DashboardLayout';
import ManageUsersClient from './ManageUsersClient';

export default function ManageUsersPage() {
  return (
    <DashboardLayout>
      <ManageUsersClient />
    </DashboardLayout>
  );
}