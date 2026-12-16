import React from 'react';
import { Link } from 'react-router-dom';

export const APP_STORE_URL = 'https://apps.apple.com/us/app/tromme/id6762415193';
export const WEB_APP_URL = 'https://web.tromme.app';

// Apple's official badge: use unmodified, at least 40 px tall, with clear space of a quarter of its height.
export function AppStoreBadge({ height = 48 }) {
  return (
    <a href={APP_STORE_URL} className="inline-block rounded-[10px]" aria-label="Download on the App Store">
      <img src="/badges/app-store-black.svg" alt="" height={height} width={Math.round(height * 2.9916)} style={{ display: 'block', height, width: 'auto' }} />
    </a>
  );
}

const footerColumns = [
  {
    title: 'Get Tromme',
    links: [
      { label: 'iPhone and iPad', href: APP_STORE_URL },
      { label: 'Mac', to: '/#mac' },
      { label: 'Apple TV', to: '/#apple-tv' },
      { label: 'Tromme Web', href: WEB_APP_URL },
      { label: 'Tromme +', to: '/#plus' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Support', to: '/support' },
      { label: 'Status', to: '/status' },
      { label: 'Contact', href: 'mailto:support@tromme.app' },
      { label: 'Feature requests', href: 'mailto:feature@tromme.app' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },
];

function FooterLink({ link }) {
  const cls = 'text-[15px] hover:underline underline-offset-4';
  return link.to ? (
    <Link to={link.to} className={cls}>{link.label}</Link>
  ) : (
    <a href={link.href} className={cls}>{link.label}</a>
  );
}

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href={WEB_APP_URL}
        className="block text-center text-[14px] px-5 py-2.5 hover:underline underline-offset-4"
        style={{ background: 'var(--ink)', color: '#fff' }}
      >
        Tromme Web is here. Play your Plex music in the browser.
      </a>
      <header
        className="sticky top-0 z-40"
        style={{ background: 'rgba(253,252,252,0.85)', backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)' }}
      >
        <div className="max-w-[1180px] mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5">
              <img src="/logo.png" alt="" width={28} height={28} style={{ display: 'block' }} />
              <span className="text-[19px] font-semibold" style={{ letterSpacing: '-0.02em' }}>Tromme</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1 text-[14px]" aria-label="Main">
              <Link to="/#features" className="px-3 py-2 rounded-full hover:bg-black/5">Features</Link>
              <Link to="/#mac" className="px-3 py-2 rounded-full hover:bg-black/5">Mac</Link>
              <Link to="/#apple-tv" className="px-3 py-2 rounded-full hover:bg-black/5">Apple TV</Link>
              <Link to="/#plus" className="px-3 py-2 rounded-full hover:bg-black/5">Tromme +</Link>
              <Link to="/support" className="px-3 py-2 rounded-full hover:bg-black/5">Support</Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <a href={WEB_APP_URL} className="btn btn-white btn-sm hidden sm:inline-flex">Open Tromme Web</a>
            <a href={APP_STORE_URL} className="btn btn-sm">Get the app</a>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="outline-none flex-1">
        {children}
      </main>

      <footer className="mt-24">
        <div className="max-w-[1180px] mx-auto px-5 pt-14 pb-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src="/logo.png" alt="" width={24} height={24} style={{ display: 'block' }} />
              <span className="text-[18px] font-semibold" style={{ letterSpacing: '-0.02em' }}>Tromme</span>
            </Link>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-[13px]" style={{ color: 'var(--ink-soft)' }}>{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}><FooterLink link={l} /></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-[1180px] mx-auto px-5 pb-10">
          <p className="text-[13px] max-w-[640px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
            Copyright © 2026 Tromme. All rights reserved. Not affiliated with Plex, Inc.
            Plex and Plex Media Server are trademarks of Plex, Inc.
          </p>
        </div>
      </footer>
    </div>
  );
}

export function DocHeader({ title, intro, updated }) {
  return (
    <section className="px-5 pt-16 pb-10">
      <div className="max-w-[720px] mx-auto">
        <h1 className="font-display h-hero">{title}</h1>
        <p className="mt-5 text-[18px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>{intro}</p>
        {updated && (
          <p className="mt-5 text-[13px]" style={{ color: 'var(--ink-soft)' }}>Last updated: {updated}</p>
        )}
      </div>
    </section>
  );
}
