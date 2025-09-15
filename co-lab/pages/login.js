import { useAuth } from '../components/AuthContext';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Login(){
  const { user, login } = useAuth();
  const router = useRouter();
  const next = router.query.next || '/';
  const [email, setEmail] = useState('demo@colab.ai');
  const [password, setPassword] = useState('Demo@123');
  const [err, setErr] = useState('');

  useEffect(()=>{
    if (user) router.replace(next);
  }, [user, next, router]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await login(email, password);
    if (!res.ok) setErr(res.error || 'Login failed');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-card border border-border rounded-2xl shadow-soft p-6">
        <h1 className="text-2xl font-bold mb-2">Login</h1>
        <p className="text-sm text-muted mb-4">Demo user: <b>demo@colab.ai</b> / <b>Demo@123</b></p>
        <form onSubmit={submit} className="grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm">Email</span>
            <input className="border border-border rounded-xl px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} required />
          </label>
          <label className="grid gap-1">
            <span className="text-sm">Password</span>
            <input className="border border-border rounded-xl px-3 py-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </label>
          {err && <p className="text-sm text-red-700">{err}</p>}
          <button className="mt-2 px-4 py-2 rounded-2xl bg-teal text-white hover:bg-teal-hover">Sign in</button>
        </form>
      </div>
    </div>
  );
}
