import { SignJWT, jwtVerify, JWTPayload } from 'jose';

const secretKey = new TextEncoder().encode(process.env.JWT_SECRET || 'erp-super-secret-key-2024');

export async function signJwt(payload: JWTPayload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(secretKey);
}

export async function verifyJwt(token: string) {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload;
  } catch (error) {
    return null;
  }
}