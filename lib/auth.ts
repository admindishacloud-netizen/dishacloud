import crypto from "crypto";
import { cookies } from "next/headers";

/**
 * Minimal, dependency-free admin session.
 *
 * A signed cookie holds `admin.<expiry>.<hmac>`. We verify the HMAC with a
 * server secret so the cookie cannot be forged client-side. This is deliberately
 * simple — good enough for a single-admin dashboard, no external auth service.
 */

export const SESSION_COOKIE = "dc_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

const SECRET =
  process.env.SESSION_SECRET || "dishacloud-dev-secret-change-me";

function sign(value: string): string {
  return crypto.createHmac("sha256", SECRET).update(value).digest("hex");
}

export function createSessionToken(): string {
  const expiry = Date.now() + MAX_AGE * 1000;
  const payload = `admin.${expiry}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expiry, mac] = parts;
  const payload = `${role}.${expiry}`;
  const expected = sign(payload);
  // constant-time compare
  if (
    mac.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expected))
  ) {
    return false;
  }
  if (Number(expiry) < Date.now()) return false;
  return true;
}

/** Read the session cookie (server components / route handlers). */
export function isAuthed(): boolean {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export const SESSION_MAX_AGE = MAX_AGE;

/** Validate admin credentials against env (falls back to demo creds in dev). */
export function checkCredentials(username: string, password: string): boolean {
  const user = process.env.ADMIN_USER || "admin";
  const pass = process.env.ADMIN_PASS || "dishacloud123";
  const uOk =
    username.length === user.length &&
    crypto.timingSafeEqual(Buffer.from(username), Buffer.from(user));
  const pOk =
    password.length === pass.length &&
    crypto.timingSafeEqual(Buffer.from(password), Buffer.from(pass));
  return uOk && pOk;
}
