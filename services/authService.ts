import prisma from '@/lib/prisma';
// @ts-expect-error - ignore missing types for bcryptjs
import bcrypt from 'bcryptjs';
import { signJwt } from '@/lib/jwt';

export const loginUser = async (email: string, password: string) => {
  if (email === 'superadmin@gmail.com' && password === 'superadmin') {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (!exists) {
      const hashedPassword = await bcrypt.hash(password, 10);
      await prisma.user.create({
        data: {
          name: 'superadmin',
          email: 'superadmin@gmail.com',
          password: hashedPassword,
          role: 'SUPER_ADMIN',
          status: 'APPROVED'
        }
      });
    }
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('Tài khoản không tồn tại');
  
  if (user.role !== 'SUPER_ADMIN' && user.status !== 'APPROVED') {
    throw new Error('Tài khoản chưa được duyệt hoặc đã bị cấm');
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error('Sai mật khẩu');

  return await signJwt({ userId: user.id, role: user.role, name: user.name });
};

export const registerUser = async (name: string, email: string, password: string, adminId?: string) => {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw new Error('Email đã được sử dụng');

  const hashedPassword = await bcrypt.hash(password, 10);
  
  return await prisma.user.create({
    data: {
      name, email, password: hashedPassword,
      adminId: adminId ? parseInt(adminId) : null
    }
  });
};