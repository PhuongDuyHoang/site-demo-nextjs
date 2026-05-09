'use server';

import { loginUser, registerUser } from '@/services/authService';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
  try {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const token = await loginUser(email, password);
    
    const cookieStore = await cookies();
    cookieStore.set('token', token, { httpOnly: true, path: '/' });
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function registerAction(formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const adminId = formData.get('adminId') as string;
    await registerUser(name, email, password, adminId);
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('token');
  redirect('/login');
}