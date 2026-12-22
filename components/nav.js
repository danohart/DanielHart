import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

const links = [
  ['/services/', 'Services'],
  ['/work/', 'Work'],
  ['/about/', 'About'],
  ['/audit/', 'Website audit'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useRouter();
  return (
    <nav aria-label="Main" className="site-nav d-flex align-items-center">
      <Link href="/" className="wordmark">
        <svg viewBox="0 0 42 32" aria-hidden="true" fill="none"
          stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 7 3 16l9 9M30 7l9 9-9 9M25 3l-8 26" />
        </svg>
        Daniel Hart
      </Link>
      <button type="button" className="nav-toggle d-lg-none" aria-controls="nav-links"
        aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close ×' : 'Menu ☰'}
      </button>
      <div id="nav-links" className={`nav-links d-lg-flex ${open ? 'd-flex' : 'd-none'}`}>
        {links.map(([url, label]) => (
          <Link key={url} href={url} onClick={() => setOpen(false)}
            aria-current={pathname === url.slice(0, -1) ? 'page' : undefined}>{label}</Link>
        ))}
      </div>
      <Link className="btn btn-primary" href="/hire/">Let’s talk</Link>
    </nav>
  );
}
