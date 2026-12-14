import React, { useEffect, useRef } from 'react';
import Layout, { APP_STORE_URL, WEB_APP_URL } from '../components/Layout.jsx';

const featureGroups = [
  {
    name: 'Listening',
    items: [
      { title: 'Lossless streaming', desc: 'FLAC files play as Apple Lossless. See the format and bit depth on every album.' },
      { title: 'Synced lyrics', desc: 'Lyrics highlight word by word as the song plays, even offline.' },
      { title: 'Crossfade', desc: 'Blend songs together over 3 to 10 seconds. Free for everyone.' },
      { title: 'Sound Check', desc: 'Keeps volume even from song to song.' },
      { title: 'Offline downloads', desc: 'Download songs, albums, playlists or your whole library. Music Cache keeps your next songs ready.' },
      { title: 'CarPlay', desc: 'Home, Artists, Albums and Playlists in the car.' },
    ],
  },
  {
    name: 'Discovery',
    items: [
      { title: 'Magic Mix and stations', desc: 'Endless mixes from any song, album or artist, matched by style and mood.' },
      { title: 'Infinite Mode', desc: 'Keeps your queue going with similar music.' },
      { title: 'Artist Mixes', desc: 'Fresh artist stations on Home and CarPlay, every hour.' },
    ],
  },
  {
    name: 'Your library',
    items: [
      { title: 'Home your way', desc: 'Choose and reorder your Home sections and tabs.' },
      { title: 'Browse and search', desc: 'Shuffle any genre, sort playlists in a grid or list, and search any list.' },
      { title: 'Apple Music artwork', desc: 'Album covers, artist photos and artist logos.' },
      { title: 'Automatic details', desc: 'New albums and artists get Apple Music details.' },
      { title: 'Editing', desc: 'Change tags, record labels and artwork right from the app.' },
      { title: 'Share cards', desc: 'Share songs and albums as an image with artwork or lyrics.' },
    ],
  },
  {
    name: 'And more',
    items: [
      { title: 'No Plex Pass required', desc: 'Works with any Plex account.' },
      { title: 'Plex Home users', desc: 'Switch users with a PIN. Everyone gets their own settings.' },
      { title: 'Siri', desc: 'Say "Play Abbey Road in Tromme" to start music hands free.' },
      { title: 'iPad', desc: 'A sidebar layout made for bigger screens.' },
      { title: 'Dark mode', desc: 'Choose true black or dark gray.' },
      { title: 'Concerts', desc: 'Upcoming shows on artist pages.' },
    ],
  },
];

const heroShots = [
  { src: '/screenshots/album-details.png', alt: 'Tromme album details screen' },
  { src: '/screenshots/hero-portrait.png', alt: 'Tromme Now Playing screen' },
  { src: '/screenshots/artist-details.png', alt: 'Tromme artist details screen' },
];

const showcase = [
  {
    eyebrow: 'Your library',
    title: 'Browse everything. Find anything.',
    text: 'Your whole library on Home, with the tabs you choose. Browse genres, search any list, and sort playlists your way.',
    img: '/screenshots/library-portrait.png',
    alt: 'Tromme Home with library rows and Artist Mixes',
  },
  {
    eyebrow: 'Playback',
    title: 'Lossless, by default.',
    text: 'High-fidelity streaming with ALAC transcoding for your FLAC files. Pick up where you left off, and repeat one song or your whole queue.',
    img: '/screenshots/playback-portrait.png',
    alt: 'Tromme now playing screen with word-synced lyrics',
  },
  {
    eyebrow: 'Discover',
    title: 'The music keeps going.',
    text: "Magic Mix, stations and Artist Mixes match music by style and mood. Infinite Mode keeps your queue flowing, and crossfade blends one song into the next.",
    img: '/screenshots/discover-portrait.png',
    alt: 'Tromme Playing Next queue with shuffle, repeat, and Magic Mix controls',
  },
];

export default function TrommeLanding() {
  const shotsRef = useRef(null);

  // Always start the phone carousel on the middle screenshot.
  useEffect(() => {
    const el = shotsRef.current;
    if (!el) return undefined;
    const center = () => {
      const middle = el.children[1];
      if (!middle) return;
      const left = middle.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
      el.scrollLeft = left - (el.clientWidth - middle.clientWidth) / 2;
    };
    center();
    const raf = requestAnimationFrame(center);
    const timeout = setTimeout(center, 150);
    window.addEventListener('pageshow', center);
    window.addEventListener('load', center);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      window.removeEventListener('pageshow', center);
      window.removeEventListener('load', center);
    };
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="px-5 pt-16 md:pt-24 text-center overflow-hidden">
        <div className="max-w-[900px] mx-auto">
          <p className="eyebrow">Tromme for iPhone, iPad and Mac.</p>
          <h1 className="font-display mt-4" style={{ fontSize: 'clamp(44px, 8vw, 88px)' }}>
            Your Plex music,
            <br />
            <span style={{ background: 'linear-gradient(90deg, var(--orange-bright), #e8421f)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              played your way.
            </span>
          </h1>
          <p className="mt-6 text-[20px] mx-auto max-w-[620px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
            Lossless streaming, word-synced lyrics, crossfade and offline downloads. Free to use, and no Plex Pass required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={APP_STORE_URL} className="btn">Download on the App Store</a>
            <a href="#features" className="btn btn-ghost">Explore features</a>
          </div>
        </div>
        <div ref={shotsRef} className="hero-shots md:hidden mt-14 -mx-5 flex overflow-x-auto snap-x snap-mandatory gap-3" style={{ scrollbarWidth: 'none', paddingInline: 'calc(50% - 130px)', scrollPaddingInline: 'calc(50% - 130px)' }}>
          {heroShots.map((h) => (
            <img key={h.src} src={h.src} alt={h.alt} className="snap-center flex-shrink-0 block" style={{ width: 260 }} />
          ))}
        </div>
        <div className="hidden md:flex mt-14 mx-auto items-center justify-center gap-6">
          {heroShots.map((h, i) => (
            <img key={h.src} src={h.src} alt={h.alt} className="block" style={{ width: i === 1 ? 360 : 280 }} />
          ))}
        </div>
      </section>

      {/* Bento */}
      <section id="features" className="px-5 py-20" style={{ background: 'var(--paper-deep)' }}>
        <div className="max-w-[1080px] mx-auto">
          <h2 className="font-display text-center" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
            Built for how you listen.
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {showcase.map((s) => (
              <div key={s.eyebrow} className="rounded-[28px] bg-white pt-9 flex flex-col overflow-hidden" style={{ border: '1px solid var(--line)' }}>
                <div className="px-7">
                  <p className="eyebrow">{s.eyebrow}</p>
                  <h3 className="font-display mt-2 text-[28px]">{s.title}</h3>
                  <p className="mt-3 text-[16px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>{s.text}</p>
                </div>
                <div className="mt-auto pt-8 flex justify-center">
                  <img src={s.img} alt={s.alt} className="block w-[72%] max-w-[260px]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature list */}
      <section className="px-5 py-20">
        <div className="max-w-[1080px] mx-auto">
          <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>
            Everything you'd want.
          </h2>
          {featureGroups.map((g) => (
            <div key={g.name} className="mt-12">
              <p className="eyebrow">{g.name}</p>
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
                {g.items.map((f) => (
                  <div key={f.title} style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                    <h3 className="text-[18px] font-bold">{f.title}</h3>
                    <p className="text-[15px] mt-1.5" style={{ color: 'var(--ink-soft)', lineHeight: 1.55 }}>
                      {f.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tromme + */}
      <section className="px-5 pb-20">
        <div
          className="max-w-[1080px] mx-auto rounded-[32px] p-8 md:p-14"
          style={{ background: 'var(--ink)', color: 'var(--paper)' }}
        >
          <p className="eyebrow" style={{ color: 'var(--orange-bright)' }}>Tromme +</p>
          <h2 className="font-display mt-3" style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>
            Free to use. Tromme + if you want more.
          </h2>
          <p className="mt-4 text-[18px]" style={{ color: '#d8cdbf', lineHeight: 1.6 }}>
            Everything above is free. Tromme + adds Auto Mix, smart crossfades timed to the lyrics,
            plus Cleanup Library, animated album artwork, track trim, smaller downloads and premium
            app icons.
          </p>
        </div>
      </section>

      {/* Mac */}
      <section id="mac" className="px-5 pb-20">
        <div className="max-w-[1080px] mx-auto">
          <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>
            Get Tromme on Mac.
          </h2>
          <div className="mt-8 grid md:grid-cols-2 gap-5">
            <div className="rounded-[28px] bg-white p-7 md:p-9 flex flex-col" style={{ border: '1px solid var(--line)' }}>
              <p className="eyebrow">Mac with Apple silicon</p>
              <h3 className="font-display mt-2 text-[28px]">The full app.</h3>
              <p className="mt-3 text-[16px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Install Tromme for iPad from the Mac App Store. Everything works, including downloads and Tromme +.
              </p>
              <p className="mt-auto pt-7">
                <a href={APP_STORE_URL} className="btn">View in the App Store</a>
              </p>
            </div>
            <div className="rounded-[28px] bg-white p-7 md:p-9 flex flex-col" style={{ border: '1px solid var(--line)' }}>
              <p className="eyebrow">Any Mac</p>
              <h3 className="font-display mt-2 text-[28px]">Tromme Web Beta in your Dock.</h3>
              <p className="mt-3 text-[16px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Open web.tromme.app in Safari, then choose File &gt; Add to Dock. It opens in its own window. Requires macOS Sonoma or later.
              </p>
              <p className="mt-auto pt-7">
                <a href={WEB_APP_URL} className="btn btn-ghost">Open Tromme Web</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="px-5 pb-24">
        <div
          className="max-w-[1080px] mx-auto rounded-[32px] px-6 py-20 text-center"
          style={{ background: 'linear-gradient(160deg, #cf400a, #b5360a)', color: '#fff' }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>Get Tromme.</h2>
          <p className="mt-4 text-[19px]">Point it at your Plex server and you're listening in seconds.</p>
          <p className="mt-8">
            <a href={APP_STORE_URL} className="btn" style={{ background: '#fff', color: 'var(--ink)' }}>
              Download on the App Store
            </a>
          </p>
          <p className="text-[13px] mt-6">
            Requires iOS/iPadOS 27 or later. A Plex Media Server is required.
          </p>
        </div>
      </section>
    </Layout>
  );
}
