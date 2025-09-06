import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
      <h1>Luxe Boutique — Stable Build</h1>
      <p>Next.js 15.5.2 + React 19 + TypeScript + Prisma(SQLite) + iron-session v8</p>
      <ul>
        <li><Link href="/signin">Sign in</Link></li>
        <li><Link href="/admin">Admin (requires sign-in)</Link></li>
      </ul>
    </main>
  );
}
