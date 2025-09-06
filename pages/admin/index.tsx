import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import { getTypedSession } from '../../lib/session';

type Props = { email: string };

export default function Admin({ email }: Props) {
  return (
    <main style={{ padding: 24, fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
      <h1>Admin</h1>
      <p>Signed in as <strong>{email}</strong></p>
      <form action="/api/auth/signout" method="post">
        <button type="submit">Sign out</button>
      </form>
      <p><Link href="/">Back home</Link></p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const session = await getTypedSession(req, res);
  if (!session.user) {
    return { redirect: { destination: '/signin', permanent: false } };
  }
  return { props: { email: session.user.email } };
};
