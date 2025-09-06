import { useState } from 'react';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setStatus(data.message || (res.ok ? 'Signed in' : 'Failed'));
    if (res.ok) location.href = '/admin';
  }

  return (
    <main style={{ padding: 24, fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
      <h1>Sign in</h1>
      <form onSubmit={submit}>
        <div>
          <label>Email</label><br/>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label>Password</label><br/>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit">Sign in</button>
      </form>
      {status && <p>{status}</p>}
      <p>Demo credentials come from env: <code>DEMO_EMAIL</code> / <code>DEMO_PASSWORD</code>.</p>
    </main>
  );
}

// Force SSR to avoid static generation of this page in production
export async function getServerSideProps() {
  return { props: {} };
}
