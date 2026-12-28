import React, { useState } from 'react';
import { IoAdd } from 'react-icons/io5';
import Layout, { AppStoreBadge, WEB_APP_URL } from '../components/Layout.jsx';
import { plexampFaqs } from '../plexampFaqs.js';

const chooseTromme = [
  'You care how your music player looks and feels.',
  'You want lyrics and offline downloads without paying for Plex Pass.',
  'You want to edit tags, artwork and playlists without going back to your computer.',
  'You listen on an iPhone or iPad with iOS 27 or iPadOS 27, or a Mac with Apple silicon.',
];

const choosePlexamp = [
  'You use Android, Windows or Linux, or a device that can\'t run iOS 27.',
  'You play to Chromecast, Sonos or other network speakers without AirPlay.',
  'You want an equalizer, visualizers, player skins or Home Screen widgets.',
  'You already have Plex Pass, which unlocks the rest of Plexamp.',
];

// [feature, Tromme, Plexamp]. Update the "Checked on" line when these change.
const comparison = [
  {
    name: 'Price',
    rows: [
      ['The app', 'Free', 'Free'],
      ['Paid upgrade', 'Tromme +, $0.99 a month or $9.99 a year, for optional extras', 'Plex Pass, $6.99 a month or $69.99 a year, for all of Plex'],
    ],
  },
  {
    name: 'Listening',
    rows: [
      ['Lyrics', 'Free, word by word when available', 'Plex Pass, word by word'],
      ['Offline downloads', 'Free, in original quality', 'Plex Pass'],
      ['Crossfade', 'Free, 3 to 10 seconds. Auto Mix, timed to the lyrics, is in Tromme +', 'Free, called Sweet Fades. Sweet Blends, a preview, needs Plex Pass'],
      ['Gapless playback', 'Free', 'Free'],
      ['Volume leveling', 'Free, called Sound Check', 'Free, called loudness leveling'],
      ['Mixes and radio', 'Free: Magic Mix, stations and Infinite Mode', 'Free stations. Mix builders, Guest DJs, track radio and playlist suggestions need Plex Pass'],
      ['Equalizer', 'No', 'Plex Pass'],
    ],
  },
  {
    name: 'Design and library',
    rows: [
      ['Color from the artwork', 'Free', 'Free'],
      ['Animated artwork', 'Tromme +', 'Not in Plex\'s feature list'],
      ['Edit tags, artwork and matches', 'Free. Cleanup Library, for everything at once, is in Tromme +', 'Not in Plex\'s feature list'],
      ['Player skins', 'No', 'Free'],
      ['Visualizers', 'No', 'Free'],
    ],
  },
  {
    name: 'Devices',
    rows: [
      ['iPhone and iPad', 'iOS or iPadOS 27 and later', 'iOS or iPadOS 16.4 and later'],
      ['Mac', 'App for Apple silicon. Tromme Web on any Mac', 'App for Apple silicon and Intel'],
      ['Windows and Linux', 'Tromme Web, in the browser', 'Apps for both'],
      ['Android', 'No app', 'Yes, with Android Auto'],
      ['CarPlay', 'Free', 'Free'],
      ['AirPlay', 'Yes', 'Yes'],
      ['Sonos', 'Through AirPlay, on speakers that support it', 'Yes, directly'],
      ['UPnP and DLNA', 'No', 'Yes'],
      ['Chromecast', 'No', 'Yes'],
      ['Home Screen widgets', 'No', 'Yes'],
      ['Siri', 'Yes', 'Yes'],
    ],
  },
];

function Cell({ text }) {
  return <td>{text.startsWith('Free') ? <><b>Free</b>{text.slice(4)}</> : text}</td>;
}

function Feature({ title, text, children }) {
  return (
    <div>
      {children}
      <h3 className="font-display h-card mt-6 px-2">{title}</h3>
      <p className="mt-2 px-2 text-[16px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>{text}</p>
    </div>
  );
}

function PhonePanel({ src, alt, height, background }) {
  return (
    <div className="panel plexamp-panel" style={{ background }}>
      <img src={src} alt={alt} width={600} height={height} loading="lazy" className="absolute left-1/2 -translate-x-1/2 top-10 w-[56%] max-w-[270px]" />
    </div>
  );
}

function Features() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={`px-5 pt-28 ${paused ? 'motion-paused' : ''}`} aria-labelledby="why">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="why" className="font-display h-section">What sets Tromme apart</h2>
          <button type="button" className="btn btn-white motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            Pause animations
          </button>
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-x-5 gap-y-14">
          <Feature
            title="A design built around your music"
            text="Pages take their color from the cover. Artists get full-width photos and their own logos. Pick the tabs and Home sections you want, and leave the rest out."
          >
            <PhonePanel src="/screenshots/artist-details-600.webp" height={1191} alt="Tromme artist page on iPhone, with a full-width photo, the band's logo and top songs" background="linear-gradient(180deg, #e2b48f, #6e4a35)" />
          </Feature>
          <Feature
            title="Lyrics synced word by word"
            text="Each word lights up as it's sung, or line by line when that's all there is. Lyrics are free, and they're saved with your downloads."
          >
            <div className="panel plexamp-panel lyrics-demo" aria-hidden="true">
              <p>Turn the porch light on</p>
              <p className="now"><span>Every</span> <span>window</span> <span>open</span> <span>wide</span></p>
              <p>Let the whole street sing</p>
            </div>
          </Feature>
          <Feature
            title="Album artwork that moves"
            text="Animated covers play on album pages, in Now Playing and on the Lock Screen, for albums that have one. This comes with Tromme +, from $0.99 a month."
          >
            <div className="panel plexamp-panel artwork-demo" aria-hidden="true">
              <div className="cover">
                <i className="sun" />
                <i className="wave wave-1" />
                <i className="wave wave-2" />
                <i className="wave wave-3" />
              </div>
            </div>
          </Feature>
          <Feature
            title="Your whole library, managed from your phone"
            text="Edit titles, genres, moods and record labels. Change artwork, fix a wrong match, build playlists and delete what you don't want. Changes are saved to your Plex server."
          >
            <PhonePanel src="/screenshots/album-details-600.webp" height={1182} alt="Tromme album page on iPhone, with cover art, play controls and a menu for editing" background="#cfe0f0" />
          </Feature>
        </div>
      </div>
    </section>
  );
}

function ChooseCard({ title, items, outlined }) {
  return (
    <div className={`choose ${outlined ? 'choose-outlined' : ''}`}>
      <h3 className="font-display h-card">{title}</h3>
      <ul className="mt-5 space-y-3.5">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default function PlexampAlternative() {
  return (
    <Layout>
      <div className="plexamp-page">
        {/* Hero */}
        <section className="px-5 pt-6 md:pt-10">
          <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <h1 className="font-display h-hero">The better-looking Plexamp alternative</h1>
              <p className="mt-5 text-[18px] max-w-[540px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                Tromme plays the music on your Plex server in an app designed for iPhone and iPad. Word-synced lyrics and offline downloads are free, and you can manage your whole library from your phone.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <AppStoreBadge />
                <a href="#compare" className="btn btn-white !min-h-[48px]">See the comparison</a>
              </div>
            </div>
            <div className="panel h-[370px] sm:h-[440px] lg:h-[540px] relative" style={{ background: 'radial-gradient(120% 90% at 50% 0%, #f6a27a 0%, #e8551f 45%, #6b2410 100%)' }}>
              <img src="/screenshots/library-portrait-600.webp" alt="Tromme Library on iPhone, with Artist Mixes and recently added albums" width={600} height={1191} className="absolute left-[7%] top-10 w-[48%] max-w-[270px] -rotate-[4deg]" />
              <img src="/screenshots/hero-portrait-600.webp" alt="Tromme Now Playing screen on iPhone, colored to match the album artwork" width={600} height={1191} className="absolute right-[7%] top-[72px] w-[48%] max-w-[270px] rotate-[4deg]" />
            </div>
          </div>
        </section>

        <Features />

        {/* Verdict */}
        <section className="px-5 pt-28" aria-labelledby="pick">
          <div className="max-w-[1180px] mx-auto">
            <h2 id="pick" className="font-display h-section">Which one suits you</h2>
            <div className="mt-10 grid md:grid-cols-2 gap-5">
              <ChooseCard title="Choose Tromme if" items={chooseTromme} />
              <ChooseCard title="Choose Plexamp if" items={choosePlexamp} outlined />
            </div>
          </div>
        </section>

        {/* Table */}
        <section id="compare" className="px-5 pt-28 scroll-mt-10" aria-labelledby="compare-title">
          <div className="max-w-[1180px] mx-auto">
            <h2 id="compare-title" className="font-display h-section">Tromme and Plexamp, feature by feature</h2>
            <table className="compare-table" aria-labelledby="compare-title">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Tromme</th>
                  <th scope="col">Plexamp</th>
                </tr>
              </thead>
              {comparison.map((group) => (
                <tbody key={group.name}>
                  <tr>
                    <th scope="rowgroup" colSpan={3}>{group.name}</th>
                  </tr>
                  {group.rows.map(([feature, tromme, plexamp]) => (
                    <tr key={feature}>
                      <th scope="row">{feature}</th>
                      <Cell text={tromme} />
                      <Cell text={plexamp} />
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
            <p className="mt-5 text-[14px] max-w-[720px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
              Checked on December 27, 2026 against Plexamp 5.0.2, Plex's feature list and US prices. Both apps need a Plex Media Server and a Plex account. If something here is out of date, email{' '}
              <a href="mailto:support@tromme.app" className="doc-link">support@tromme.app</a> and we'll fix it.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 pt-28" aria-labelledby="faq">
          <div className="max-w-[780px] mx-auto">
            <h2 id="faq" className="font-display h-section">Common questions</h2>
            <div className="mt-8 space-y-2">
              {plexampFaqs.map((f, i) => (
                <details key={f.q} className="faq" open={i === 0}>
                  <summary>
                    {f.q}
                    <IoAdd aria-hidden="true" />
                  </summary>
                  <div className="faq-body">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final call */}
        <section className="px-5 pt-28 text-center">
          <img src="/logo.png" alt="" width={72} height={72} className="mx-auto block" />
          <h2 className="font-display h-section mt-6">Try Tromme with your own library</h2>
          <p className="mt-4 text-[18px] max-w-[540px] mx-auto" style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}>
            Sign in to Plex, pick your server, press play. It's free, and Plexamp can stay where it is.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
            <AppStoreBadge />
            <a href={WEB_APP_URL} className="btn btn-white !min-h-[48px]">Try Tromme Web</a>
          </div>
        </section>
      </div>
    </Layout>
  );
}
