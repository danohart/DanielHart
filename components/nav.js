import Arrow from './arrow';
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
        <svg viewBox="0 0 40 40" aria-hidden="true">
          {[0, 30, 60, 90, 120, 150].map(angle => (
            <path key={angle} transform={`rotate(${angle} 20 20)`} d="M20 0V40" stroke="currentColor" strokeWidth="5" />
          ))}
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
      <Link className="btn btn-primary" href="/hire/">Let’s talk <Arrow /></Link>
    </nav>
  );
}
