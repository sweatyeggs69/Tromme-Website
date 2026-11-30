import React from 'react';
import Layout, { DocHeader } from '../components/Layout.jsx';

const groups = [
  {
    name: 'In the next update',
    items: [
      { title: 'Tromme for Mac', desc: 'Your Plex music library on your Mac.' },
      { title: 'Holiday Mixes', desc: 'Start Magic Mix or Infinite Mode from a holiday song and the mix stays in the season.' },
      { title: '8 languages', desc: 'English (US and UK), Spanish, German, French, Canadian French, Brazilian Portuguese and Japanese.' },
      { title: 'Shared playlists', desc: 'Playlists shared with you show up next to your own.' },
      { title: 'Smoother Auto Mix', desc: 'Cleaner, more natural blends between songs with Tromme +.' },
      { title: 'Plex app icon', desc: 'A new icon in the Premium Icon Pack with Tromme +.' },
      { title: 'Downloads stay in sync', desc: 'Downloaded playlists pick up new songs, and songs removed from your server leave your device.' },
      { title: 'Fresher Artist Mixes', desc: 'Built from the artists you played in the last two weeks.' },
      { title: 'Better artist matching', desc: 'New artists find their Apple Music photo and details more reliably.' },
      { title: 'Renamed artists', desc: 'Renaming an artist in Plex updates their albums, songs and playlists everywhere.' },
      { title: 'New Playlist button', desc: 'Make a playlist right from the Playlists page.' },
      { title: 'CarPlay shuffle', desc: 'Shuffle starts on a random song and shows when it is on.' },
    ],
  },
];

export default function Roadmap() {
  return (
    <Layout>
      <DocHeader
        title="Roadmap"
        intro="What we're working on for the next Tromme update."
      />

      <section className="px-5 pb-24">
        <div className="max-w-[720px] mx-auto space-y-14">
          {groups.map((g) => (
            <div key={g.name}>
              <h2 className="eyebrow">{g.name}</h2>
              <div className="mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-8">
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
    </Layout>
  );
}
