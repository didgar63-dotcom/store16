import { getIronSession } from 'iron-session';
import type { IronSession } from 'iron-session';

export type SessionUser = { email: string; role?: string };
export type SessionData = { user?: SessionUser };

export const sessionOptions = {
  password: process.env.SESSION_PASSWORD || 'replace-this-with-32+chars-secret',
  cookieName: 'luxe_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    httpOnly: true,
    path: '/',
  },
};

/** Helper to get a typed session in API routes (pages/api). */
export async function getTypedSession(
  req: Parameters<typeof getIronSession>[0],
  res: Parameters<typeof getIronSession>[1],
): Promise<IronSession<SessionData>> {
  return getIronSession<SessionData>(req, res, sessionOptions);
}
