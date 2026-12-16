import React, { useEffect, useRef, useState } from 'react';
import {
  IoAdd,
  IoAlbumsOutline,
  IoCarSportOutline,
  IoCheckmark,
  IoChatbubbleEllipsesOutline,
  IoChevronBack,
  IoChevronForward,
  IoCloudDownloadOutline,
  IoDesktopOutline,
  IoGlobeOutline,
  IoHeadsetOutline,
  IoHelpCircleOutline,
  IoImageOutline,
  IoInfiniteOutline,
  IoLaptopOutline,
  IoPeopleOutline,
  IoPhonePortraitOutline,
  IoSparklesOutline,
  IoTabletPortraitOutline,
  IoTvOutline,
} from 'react-icons/io5';
import { Link } from 'react-router-dom';
import Layout, { APP_STORE_URL, AppStoreBadge, WEB_APP_URL } from '../components/Layout.jsx';

const heroFan = [
  { src: '/screenshots/discover-portrait.png', alt: 'Tromme Playing Next queue' },
  { src: '/screenshots/album-details.png', alt: 'Tromme album page' },
  { src: '/screenshots/hero-portrait.png', alt: 'Tromme Now Playing screen' },
  { src: '/screenshots/artist-details.png', alt: 'Tromme artist page' },
  { src: '/screenshots/library-portrait.png', alt: 'Tromme Library and Home' },
];

const stats = [
  { value: 'Free', label: 'No Plex Pass needed' },
  { value: 'Lossless', label: 'FLAC plays as ALAC' },
  { value: 'Everywhere', label: 'iPhone, iPad, Mac, web' },
];

const tvScreens = [
  { src: '/screenshots/tv/now-playing.webp', label: 'Now Playing', alt: 'Tromme for Apple TV Now Playing screen' },
  { src: '/screenshots/tv/lyrics.webp', label: 'Lyrics', alt: 'Tromme for Apple TV with synced lyrics' },
  { src: '/screenshots/tv/album-details.webp', label: 'Albums', alt: 'Tromme for Apple TV album page' },
  { src: '/screenshots/tv/artist-details.webp', label: 'Artists', alt: 'Tromme for Apple TV artist page' },
  { src: '/screenshots/tv/home.webp', label: 'Home', alt: 'Tromme for Apple TV Home with Recently Played and Recently Added' },
  { src: '/screenshots/tv/playlists.webp', label: 'Playlists', alt: 'Tromme for Apple TV playlists' },
];

const carousel = [
  { kind: 'icon', icon: IoCarSportOutline, caption: 'CarPlay with Home, Artists, Albums and Playlists' },
  { kind: 'quote', tone: 'orange', text: 'Blend one song into the next over 3 to 10 seconds.', caption: 'Crossfade, free for everyone' },
  { kind: 'shot', src: '/screenshots/artist-details.png', alt: 'Tromme artist page', caption: 'Artist pages with top songs, discography and concerts' },
  { kind: 'icon', icon: IoCloudDownloadOutline, caption: 'Download songs, albums, playlists or your whole library' },
  { kind: 'quote', tone: 'dark', text: '"Play Abbey Road in Tromme"', caption: 'Start music hands free with Siri' },
  { kind: 'icon', icon: IoPeopleOutline, caption: 'Plex Home users switch with a PIN and keep their own settings' },
];

const featureGroups = [
  {
    name: 'Listening',
    items: [
      { title: 'Lossless streaming', desc: 'FLAC files play as Apple Lossless. See the format and bit depth on every album.' },
      { title: 'Synced lyrics', desc: 'Lyrics highlight word by word as the song plays, even offline.' },
      { title: 'Sound Check', desc: 'Keeps volume even from song to song.' },
      { title: 'Music Cache', desc: 'Keeps your next songs ready, even when the signal drops.' },
    ],
  },
  {
    name: 'Discovery',
    items: [
      { title: 'Magic Mix and stations', desc: 'Endless mixes from any song, album or artist, matched by style and mood.' },
      { title: 'Infinite Mode', desc: 'Keeps your queue going with similar music.' },
      { title: 'Artist Mixes', desc: 'Fresh artist stations on Home and CarPlay, every hour.' },
      { title: 'Concerts', desc: 'Upcoming shows on artist pages.' },
    ],
  },
  {
    name: 'Your library',
    items: [
      { title: 'Home your way', desc: 'Choose and reorder your Home sections and tabs.' },
      { title: 'Browse and search', desc: 'Shuffle any genre, sort playlists in a grid or list, and search any list.' },
      { title: 'Editing', desc: 'Change tags, record labels and artwork right from the app.' },
      { title: 'Share cards', desc: 'Share songs and albums as an image with artwork or lyrics.' },
    ],
  },
];

const platforms = [
  {
    icon: IoPhonePortraitOutline,
    title: 'iPhone',
    text: 'iOS 27 or later, with CarPlay.',
    cta: { label: 'Get the iPhone app', href: APP_STORE_URL, primary: true },
  },
  {
    icon: IoTabletPortraitOutline,
    title: 'iPad',
    text: 'iPadOS 27 or later, with a sidebar made for big screens.',
    cta: { label: 'Get the iPad app', href: APP_STORE_URL },
  },
  {
    icon: IoLaptopOutline,
    title: 'Mac with Apple silicon',
    text: 'Install Tromme for iPad from the Mac App Store. Everything works, including downloads and Tromme +.',
    cta: { label: 'View in the App Store', href: APP_STORE_URL },
  },
  {
    icon: IoTvOutline,
    title: 'Apple TV',
    text: 'tvOS 27 or later. Sign in by scanning a QR code with your phone.',
    cta: { label: 'Coming soon' },
  },
  {
    icon: IoGlobeOutline,
    title: 'Any Mac or browser',
    text: 'Tromme Web runs in the browser. On a Mac, open it in Safari and choose File > Add to Dock (macOS Sonoma or later).',
    cta: { label: 'Open Tromme Web', href: WEB_APP_URL },
  },
];

const freeFeatures = [
  'Lossless streaming and offline downloads',
  'Word-synced lyrics and crossfade',
  'Magic Mix, stations and Infinite Mode',
  'CarPlay, Siri and Plex Home users',
  'Works with any Plex account',
];

const plusFeatures = [
  { title: 'Auto Mix', desc: 'Smart crossfades timed to the lyrics' },
  { title: 'Cleanup Library', desc: 'Fix artists and albums with Apple Music details' },
  { title: 'Animated album artwork', desc: 'Motion covers in Now Playing' },
  { title: 'Track trim', desc: 'Skip long intros and outros' },
  { title: 'Smaller downloads', desc: 'Save space with compact files' },
  { title: 'Premium app icons', desc: 'Make Tromme look your way' },
];

const faqs = [
  { q: 'Do I need Plex Pass?', a: 'No. Tromme works with any standard Plex account.' },
  { q: 'What do I need to get started?', a: 'An iPhone or iPad on iOS or iPadOS 27 or later, or a Mac with Apple silicon, and a Plex Media Server you can sign in to.' },
  { q: 'Is there an Apple TV app?', a: 'Tromme for Apple TV is coming soon, included with the same download. Browse, search and play your library with synced lyrics. Tromme + features are on iPhone, iPad and Mac.' },
  { q: 'How do I sign in on Apple TV?', a: 'Open Tromme on your Apple TV and scan the QR code with your phone, or go to plex.tv/link and enter the code shown on the TV.' },
  { q: 'Does Tromme support FLAC?', a: 'Yes. FLAC files on your server play as lossless Apple Lossless (ALAC).' },
  { q: 'Is CarPlay supported?', a: 'Yes. Tromme supports CarPlay with Home, Artists, Albums and Playlists.' },
  { q: 'What is Magic Mix?', a: 'An endless mix matched to the style and mood of whatever you start it from.' },
  { q: 'Is my data private?', a: 'Yes. The Tromme app has no accounts, analytics or ads, and your Plex token stays in the Keychain on your device.', link: { to: '/privacy', label: 'Privacy Policy' } },
  { q: 'Why can\'t Tromme see my server?', a: 'Make sure your device can reach your Plex Media Server. Away from home, remote access must be on for the server.', link: { to: '/support', label: 'More help' } },
];

function Eyebrow({ icon: Icon, children, center }) {
  return (
    <p className={`eyebrow ${center ? 'justify-center w-full' : ''}`}>
      <span className="eyebrow-icon" aria-hidden="true"><Icon /></span>
      {children}
    </p>
  );
}

function HeroFan() {
  return (
    <div className="relative mx-auto h-[300px] sm:h-[420px] md:h-[500px] w-full max-w-[900px]">
      {heroFan.map((s, i) => {
        const o = i - 2;
        const d = Math.abs(o);
        return (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            className={`absolute left-1/2 bottom-0 w-[150px] sm:w-[190px] md:w-[230px] ${d === 2 ? 'hidden sm:block' : ''}`}
            style={{
              transform: `translateX(calc(-50% + ${o * 62}%)) rotate(${o * 5}deg) scale(${1 - d * 0.1})`,
              transformOrigin: '50% 100%',
              zIndex: 10 - d,
              filter: d ? 'drop-shadow(0 12px 24px rgba(0,0,0,0.12))' : 'drop-shadow(0 20px 40px rgba(0,0,0,0.18))',
            }}
          />
        );
      })}
    </div>
  );
}

function TVFrame({ children, className = '' }) {
  return (
    <div className={`tv ${className}`}>
      <div className="tv-body">
        <div className="tv-screen">{children}</div>
      </div>
      <div className="tv-neck" aria-hidden="true" />
      <div className="tv-base" aria-hidden="true" />
    </div>
  );
}

function AppleTVShowcase() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % tvScreens.length), 4000);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <>
      <div className="panel tv-stage mt-12 mx-auto max-w-[1180px] px-5 sm:px-12 md:px-20 pt-10 sm:pt-16 pb-8 sm:pb-12">
        <TVFrame className="mx-auto max-w-[920px]">
          {tvScreens.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              aria-hidden={i !== active}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
              style={{ opacity: i === active ? 1 : 0 }}
            />
          ))}
        </TVFrame>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Apple TV screens">
        {tvScreens.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setAuto(false);
            }}
            className={`btn btn-sm ${i === active ? '' : 'btn-white'}`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </>
  );
}

function ScreensLineup() {
  return (
    <div className="panel mt-12 mx-auto max-w-[1180px] relative px-5 sm:px-10 pt-10 sm:pt-14 pb-6 sm:pb-10" style={{ background: 'linear-gradient(180deg, #f3f1ef, #e6dfd8)' }}>
      <div className="relative mx-auto max-w-[860px]">
        <TVFrame className="w-[84%]">
          <img src="/screenshots/tv/album-details.webp" alt="Tromme album page on Apple TV" width={1600} height={900} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        </TVFrame>
        <img
          src="/screenshots/hero-portrait.png"
          alt="Tromme Now Playing on iPhone"
          loading="lazy"
          decoding="async"
          className="absolute right-0 bottom-0 z-10 w-[24%]"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.25))' }}
        />
      </div>
    </div>
  );
}

function CarouselCard({ item }) {
  let visual;
  if (item.kind === 'icon') {
    const Icon = item.icon;
    visual = (
      <div className="panel h-full flex items-center justify-center" style={{ borderRadius: 28 }}>
        <span className="flex items-center justify-center w-24 h-24 rounded-[28px] bg-white text-[44px]" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
          <Icon aria-hidden="true" />
        </span>
      </div>
    );
  } else if (item.kind === 'quote') {
    const dark = item.tone === 'dark';
    visual = (
      <div
        className="h-full flex items-center p-8"
        style={{ borderRadius: 28, background: dark ? '#141414' : 'linear-gradient(160deg, #f6865a, #e8551f)', color: '#fff' }}
      >
        <p className="font-display text-[28px]" style={{ lineHeight: 1.2, letterSpacing: '-0.02em' }}>{item.text}</p>
      </div>
    );
  } else {
    visual = (
      <div className="panel h-full relative" style={{ borderRadius: 28, background: 'linear-gradient(180deg, #3a3330, #8a7a70)' }}>
        <img src={item.src} alt={item.alt} className="absolute left-1/2 -translate-x-1/2 top-6 w-[62%]" />
      </div>
    );
  }
  return (
    <li className="flex-shrink-0 w-[280px] sm:w-[320px]">
      <div className="h-[300px] sm:h-[340px]">{visual}</div>
      <p className="mt-4 text-[16px] pr-4" style={{ lineHeight: 1.45 }}>{item.caption}</p>
    </li>
  );
}

function FeatureCarousel() {
  const ref = useRef(null);
  const scroll = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };
  return (
    <>
      <ul
        ref={ref}
        className="carousel mt-10 flex gap-5 overflow-x-auto px-5"
        style={{ paddingInline: 'max(20px, calc((100vw - 1140px) / 2))', scrollPaddingInline: 'max(20px, calc((100vw - 1140px) / 2))' }}
      >
        {carousel.map((item) => (
          <CarouselCard key={item.caption} item={item} />
        ))}
      </ul>
      <div className="max-w-[1180px] mx-auto px-5 mt-8 flex items-center justify-between">
        <a href="#all" className="btn btn-white">See every feature</a>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous" className="btn btn-white !px-0 w-11">
            <IoChevronBack aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next" className="btn btn-white !px-0 w-11">
            <IoChevronForward aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}

export default function TrommeLanding() {
  return (
    <Layout>
      {/* Hero */}
      <section className="px-5 pt-12 md:pt-16 text-center overflow-hidden">
        <HeroFan />
        <h1 className="font-display h-hero mt-10 mx-auto max-w-[760px]">
          Your Plex music,
          <br />
          played your way
        </h1>
        <p className="mt-6 text-[18px] mx-auto max-w-[540px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
          Lossless streaming, word-synced lyrics, crossfade and offline downloads for iPhone, iPad and Mac.
        </p>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
          <AppStoreBadge />
          <a href={WEB_APP_URL} className="btn btn-white !min-h-[48px]">Try Tromme Web</a>
        </div>
        <ul className="mt-14 grid grid-cols-3 max-w-[560px] mx-auto gap-4">
          {stats.map((s) => (
            <li key={s.value}>
              <p className="text-[18px] sm:text-[20px] font-medium">{s.value}</p>
              <p className="text-[13px] sm:text-[14px]" style={{ color: 'var(--ink-soft)' }}>{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Apple TV */}
      <section id="apple-tv" className="px-5 pt-32 text-center scroll-mt-20">
        <Eyebrow icon={IoTvOutline} center>Apple TV</Eyebrow>
        <h2 className="font-display h-section mt-4 mx-auto max-w-[620px]">Your Plex music on the big screen</h2>
        <p className="mt-4 text-[18px] mx-auto max-w-[560px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
          Browse, search and play from the couch, with synced lyrics and full-screen Now Playing. Sign in by scanning a QR code.
        </p>
        <AppleTVShowcase />
        <p className="mt-10 flex justify-center">
          <span className="btn btn-white pointer-events-none !min-h-[48px]" style={{ color: "var(--ink-soft)" }}>Coming soon</span>
        </p>
      </section>

      {/* Two panels */}
      <section id="features" className="px-5 pt-24 scroll-mt-20">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-x-5 gap-y-14">
          <div>
            <div className="panel h-[440px] md:h-[520px] relative" style={{ background: 'linear-gradient(180deg, #f3f1ef, #e9e4df)' }}>
              <img src="/screenshots/library-portrait.png" alt="Tromme Library with Artist Mixes" className="absolute left-1/2 -translate-x-1/2 top-10 w-[56%] max-w-[270px]" />
            </div>
            <div className="mt-6 px-2">
              <h2 className="font-display h-card">Your whole library, your way</h2>
              <p className="mt-2 text-[16px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Pick the tabs and Home sections you want. Browse genres, search any list, and sort playlists in a grid or list.
              </p>
            </div>
          </div>
          <div>
            <div className="panel h-[440px] md:h-[520px] relative" style={{ background: 'linear-gradient(180deg, #4a3f38, #a08878)' }}>
              <img src="/screenshots/discover-portrait.png" alt="Tromme Playing Next queue with Magic Mix" className="absolute left-1/2 -translate-x-1/2 top-10 w-[56%] max-w-[270px]" />
            </div>
            <div className="mt-6 px-2">
              <h2 className="font-display h-card">The music keeps going</h2>
              <p className="mt-2 text-[16px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Magic Mix, stations and Artist Mixes match music by style and mood. Infinite Mode keeps the queue flowing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lyrics */}
      <section className="px-5 pt-32 text-center">
        <Eyebrow icon={IoChatbubbleEllipsesOutline} center>Synced lyrics</Eyebrow>
        <h2 className="font-display h-section mt-4 mx-auto max-w-[620px]">Every word, right on time</h2>
        <p className="mt-4 text-[18px] mx-auto max-w-[520px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
          Lyrics highlight word by word as the song plays, even offline.
        </p>
        <div
          className="panel mt-12 mx-auto max-w-[1180px] h-[420px] md:h-[560px] relative"
          style={{ background: 'radial-gradient(120% 90% at 50% 0%, #f6a27a 0%, #e8551f 45%, #6b2410 100%)' }}
        >
          <img src="/screenshots/playback-portrait.png" alt="Tromme Now Playing with word-synced lyrics" className="absolute left-1/2 top-10 w-[42%] sm:w-[30%] md:w-[24%] max-w-[300px]" style={{ transform: 'translateX(-108%) rotate(-4deg)' }} />
          <img src="/screenshots/hero-portrait.png" alt="Tromme Now Playing with album artwork" className="absolute left-1/2 top-16 w-[42%] sm:w-[30%] md:w-[24%] max-w-[300px]" style={{ transform: 'translateX(8%) rotate(4deg)' }} />
        </div>
      </section>

      {/* Split: artwork */}
      <section className="px-5 pt-32">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="panel h-[420px] md:h-[520px] relative" style={{ background: '#cfe0f0' }}>
            <img src="/screenshots/album-details.png" alt="Tromme album page with Apple Music artwork" className="absolute left-1/2 -translate-x-1/2 top-10 w-[56%] max-w-[270px]" />
          </div>
          <div className="md:pr-10">
            <Eyebrow icon={IoImageOutline}>Apple Music artwork</Eyebrow>
            <h2 className="font-display h-section mt-4">Covers and details, filled in for you</h2>
            <p className="mt-4 text-[18px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
              Album covers, artist photos and artist logos. New albums and artists get Apple Music details as they arrive, and you can edit tags and artwork right in the app.
            </p>
          </div>
        </div>
      </section>

      {/* Carousel */}
      <section className="pt-32">
        <div className="max-w-[1180px] mx-auto px-5">
          <Eyebrow icon={IoHeadsetOutline}>Built for listening</Eyebrow>
          <h2 className="font-display h-section mt-4 max-w-[600px]">Designed for how you listen</h2>
        </div>
        <FeatureCarousel />
      </section>

      {/* All features */}
      <section id="all" className="px-5 pt-32 scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <Eyebrow icon={IoAlbumsOutline}>Everything else</Eyebrow>
          <h2 className="font-display h-section mt-4">And a lot more</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {featureGroups.map((g) => (
              <div key={g.name} className="card">
                <p className="text-[14px]" style={{ color: 'var(--ink-soft)' }}>{g.name}</p>
                <ul className="mt-5 space-y-5">
                  {g.items.map((f) => (
                    <li key={f.title}>
                      <h3 className="text-[17px] font-medium">{f.title}</h3>
                      <p className="mt-1 text-[15px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>{f.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section id="mac" className="px-5 pt-32 text-center scroll-mt-20">
        <Eyebrow icon={IoDesktopOutline} center>Available everywhere</Eyebrow>
        <h2 className="font-display h-section mt-4 mx-auto max-w-[520px]">One app, every screen</h2>
        <p className="mt-4 text-[18px] mx-auto max-w-[520px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
          One download for iPhone, iPad and Mac, with Apple TV coming soon, plus Tromme Web in any browser.
        </p>
        <ScreensLineup />
        <ul className="mt-14 max-w-[1180px] mx-auto grid sm:grid-cols-2 lg:grid-cols-5 gap-5 text-left">
          {platforms.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="flex flex-col">
                <div className="panel h-[160px] sm:h-[200px] lg:h-[160px] flex items-center justify-center" style={{ borderRadius: 24 }}>
                  <span className="flex items-center justify-center w-20 h-20 rounded-[24px] bg-white text-[38px]" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
                    <Icon aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 px-1 text-[18px] font-medium">{p.title}</h3>
                <p className="mt-1.5 px-1 text-[15px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>{p.text}</p>
                <p className="mt-auto pt-5">
                  {p.cta.href ? (
                    <a href={p.cta.href} className={`btn w-full ${p.cta.primary ? '' : 'btn-white'}`}>{p.cta.label}</a>
                  ) : (
                    <span className="btn btn-white w-full pointer-events-none" style={{ color: 'var(--ink-soft)' }}>{p.cta.label}</span>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Pricing */}
      <section id="plus" className="px-5 pt-32 text-center scroll-mt-20">
        <Eyebrow icon={IoSparklesOutline} center>Tromme +</Eyebrow>
        <h2 className="font-display h-section mt-4 mx-auto max-w-[560px]">Free to use. Upgrade if you want more.</h2>
        <div className="mt-12 max-w-[1000px] mx-auto grid md:grid-cols-2 gap-5 text-left">
          <div className="rounded-[32px] bg-white p-8 md:p-10 flex flex-col" style={{ boxShadow: '0 0 0 1px var(--line)' }}>
            <p className="text-[20px]">Free</p>
            <p className="mt-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="font-display text-[40px]">$0</span>
              <span className="text-[15px]" style={{ color: 'var(--ink-soft)' }}>forever</span>
            </p>
            <hr className="my-7" style={{ borderColor: 'var(--line)' }} />
            <ul className="space-y-4">
              {freeFeatures.map((f) => (
                <li key={f} className="flex gap-3 text-[16px]">
                  <IoCheckmark className="mt-1 flex-shrink-0" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-10">
              <AppStoreBadge />
            </p>
          </div>
          <div className="rounded-[32px] p-8 md:p-10 flex flex-col" style={{ background: 'var(--card)' }}>
            <p className="text-[20px]">Tromme +</p>
            <p className="mt-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
              <span className="font-display text-[40px]">1 week free</span>
              <span className="text-[15px]" style={{ color: 'var(--ink-soft)' }}>then monthly or yearly</span>
            </p>
            <hr className="my-7" style={{ borderColor: 'rgba(0,0,0,0.08)' }} />
            <p className="text-[14px]" style={{ color: 'var(--ink-soft)' }}>Everything in Free, plus:</p>
            <ul className="mt-4 space-y-4">
              {plusFeatures.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <IoCheckmark className="mt-1 flex-shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-[16px]">{f.title}</span>
                    <span className="block text-[14px]" style={{ color: 'var(--ink-soft)' }}>{f.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-10">
              <a href={APP_STORE_URL} className="btn w-full">Try Tromme + free</a>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pt-32">
        <div className="max-w-[780px] mx-auto">
          <Eyebrow icon={IoHelpCircleOutline}>Questions</Eyebrow>
          <h2 className="font-display h-section mt-4">FAQs</h2>
          <div className="mt-10 space-y-2">
            {faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary>
                  {f.q}
                  <IoAdd aria-hidden="true" />
                </summary>
                <div className="faq-body">
                  {f.a}
                  {f.link && (
                    <>
                      {' '}
                      <Link to={f.link.to}>{f.link.label}</Link>
                    </>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="px-5 pt-32 text-center">
        <img src="/logo.png" alt="" width={72} height={72} className="mx-auto block" />
        <h2 className="font-display h-section mt-6">Start listening in seconds</h2>
        <p className="mt-4 text-[18px]" style={{ color: 'var(--ink-soft)' }}>Sign in to Plex, pick your server, press play.</p>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
          <AppStoreBadge />
          <a href={WEB_APP_URL} className="btn btn-white !min-h-[48px]">Try Tromme Web</a>
        </div>
      </section>
    </Layout>
  );
}
