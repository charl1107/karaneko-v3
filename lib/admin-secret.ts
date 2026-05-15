// lib/admin-secret.ts
const ADMIN_SECRET = process.env.ADMIN_SECRET;

if (!ADMIN_SECRET) {
  console.warn("⚠️ ADMIN_SECRET is not set in environment variables");
}

export const ADMIN_SECRET_KEY = ADMIN_SECRET || 'fallback-secret-change-this-in-production';