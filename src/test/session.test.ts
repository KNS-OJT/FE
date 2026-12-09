import { afterEach, describe, expect, it } from 'vitest';
import { clearStoredSession, loadSession, saveSession, type Session } from '@/auth/session';

const sess = (expiresAt: number): Session => ({
  accessToken: 'jwt',
  expiresAt,
  user: { userId: 1, username: 'u', fullName: 'U', role: 'MANAGER' },
});

describe('session chỉ lưu trong bộ nhớ', () => {
  afterEach(() => clearStoredSession());
  it('không ghi vào sessionStorage/localStorage', () => {
    saveSession(sess(Date.now() + 60_000));
    expect(loadSession()?.accessToken).toBe('jwt');
    expect(window.sessionStorage.length).toBe(0);
    expect(window.localStorage.length).toBe(0);
  });
  it('xóa phiên và bỏ phiên hết hạn', () => {
    saveSession(sess(Date.now() + 60_000));
    clearStoredSession();
    expect(loadSession()).toBeNull();
    saveSession(sess(Date.now() - 1));
    expect(loadSession()).toBeNull();
  });
});
