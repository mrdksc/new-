import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-mint/90 shadow soft border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-teal-dark text-lg focus-ring">
          Co-Lab
        </Link>
        <button
          className="md:hidden focus-ring px-3 py-2 rounded-xl border border-border"
          aria-label="Toggle menu"
          onClick={() => setOpen(v=>!v)}
        >☰</button>
        <div className={`md:flex items-center gap-6 ${open ? 'block' : 'hidden md:block'}`}>
          <Link href="/analyzer" className="hover:text-teal text-teal-dark focus-ring">Analyzer</Link>
          <Link href="/challenges" className="hover:text-teal text-teal-dark focus-ring">Challenges</Link>
          <Link href="/login" className="ml-2 px-3 py-2 rounded-2xl bg-teal text-white hover:bg-teal-hover focus-ring">Login</Link>
        </div>
      </div>
    </nav>
  );
}
