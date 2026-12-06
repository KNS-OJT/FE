import type { Role } from './roles';

/**
 * NƠI DUY NHẤT đọc/ghi token. Token CHỈ giữ trong biến module (bộ nhớ), tuyệt đối không ghi
 * vào localStorage/sessionStorage/cookie để giảm rủi ro bị đánh cắp qua XSS.
 * Hệ quả theo thiết kế: F5 hoặc mở tab mới sẽ phải đăng nhập lại.
 */
let current: Session | null = null;

export interface SessionUser {
  userId: number;
  username: string;
  fullName: string;
  role: Role;
}
export interface Session {
  accessToken: string;
  expiresAt: number;
  user: SessionUser;
}

export function loadSession(): Session | null {
  if (current && Date.now() >= current.expiresAt) current = null;
  return current;
}
export function saveSession(s: Session) {
  current = s;
}
export function clearStoredSession() {
  current = null;
}
