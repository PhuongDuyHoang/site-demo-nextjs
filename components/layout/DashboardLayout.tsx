import { cookies } from 'next/headers';
import { verifyJwt } from '@/lib/jwt';
import { redirect } from 'next/navigation';
import ClientLayout from './ClientLayout';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  const user = token ? await verifyJwt(token) : null;

  if (!user) redirect('/login');

  const isAdmin = user.role === 'ADMIN' || user.role === 'SUPER_ADMIN';

  return (
    <ClientLayout user={user} isAdmin={isAdmin}>
      {children}
    </ClientLayout>
  );
}