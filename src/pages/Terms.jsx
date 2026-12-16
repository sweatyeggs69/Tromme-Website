import React from 'react';
import Layout, { DocHeader } from '../components/Layout.jsx';

export default function TrommeTerms() {
  return (
    <Layout>
      <DocHeader
        title="Terms of Use"
        intro="The rules for using Tromme. By installing or using the app or Tromme Web, you agree to these terms." updated="December 16, 2026"
      />

              {/* DETAILED TERMS */}
        <section className="px-5 pb-24">
          <div className="max-w-[720px] mx-auto space-y-14">

            <Section heading="Acceptance of terms">
              <div className="tromme-body">
                <p>
                  By downloading, installing, or using Tromme, including Tromme Web at
                  web.tromme.app (together, the "app"), you agree to be bound by these Terms
                  of Use. If you do not agree, do not use the app.
                </p>
              </div>
            </Section>

            <Section heading="License">
              <div className="tromme-body">
                <p>
                  Tromme grants you a personal, non-exclusive, non-transferable, revocable
                  license to install and use the app on devices you own or control, solely
                  for your own personal, non-commercial use.
                </p>
                <p>
                  You may not copy, modify, distribute, sell, or lease any part of the app,
                  or reverse engineer or attempt to extract its source code, except to the
                  extent that these restrictions are prohibited by applicable law.
                </p>
              </div>
            </Section>

            <Section heading="Your Plex server and content">
              <div className="tromme-body">
                <p>
                  Tromme is a client for Plex Media Server. It connects to servers you
                  authenticate with and plays back media that you or the server's owner
                  have made available to you.
                </p>
                <p>
                  <strong>You are responsible</strong> for ensuring you have the right to
                  store and play the media on your Plex server. Tromme does not provide,
                  host, or license any music or media content.
                </p>
              </div>
            </Section>

            <Section heading="Not affiliated with Plex">
              <div className="tromme-body">
                <p>
                  Tromme is an independent third-party app and is not developed, endorsed,
                  sponsored by, or affiliated with Plex, Inc. "Plex" and "Plex Media Server"
                  are trademarks of Plex, Inc.
                </p>
              </div>
            </Section>

            <Section heading="No warranty">
              <div className="tromme-body">
                <p>
                  The app is provided <strong>"as is"</strong> and <strong>"as available"</strong>,
                  without warranties of any kind, either express or implied, including but
                  not limited to merchantability, fitness for a particular purpose, or
                  non-infringement.
                </p>
                <p>
                  We do not warrant that the app will be uninterrupted, error-free, secure,
                  or compatible with any particular Plex server configuration or future
                  version of Plex Media Server.
                </p>
              </div>
            </Section>

            <Section heading="Tromme Web">
              <div className="tromme-body">
                <p>
                  <strong>You use Tromme Web at your own risk.</strong> It runs in your
                  browser, and browsers differ in what they support, so features may be
                  missing, change or stop working without notice. Anything Tromme Web saves
                  in your browser can be cleared by the browser at any time.
                </p>
              </div>
            </Section>

            <Section heading="Limitation of liability">
              <div className="tromme-body">
                <p>
                  To the maximum extent permitted by law, in no event shall Tromme, its
                  developers, or its contributors be liable for any indirect, incidental,
                  special, consequential, or punitive damages, or any loss of data, arising
                  out of or in connection with your use of the app.
                </p>
              </div>
            </Section>

            <Section heading="Third-party services">
              <div className="tromme-body">
                <p>
                  Tromme is distributed through the Apple App Store and is subject to
                  Apple's terms in addition to these. Your use of Plex Media Server is
                  governed by Plex's own terms, which you can review at{' '}
                  <a href="https://www.plex.tv/about/privacy-legal/plex-terms-of-service/" target="_blank" rel="noopener noreferrer">
                    plex.tv/about/privacy-legal/plex-terms-of-service
                  </a>.
                </p>
              </div>
            </Section>

            <Section heading="Changes to these terms">
              <div className="tromme-body">
                <p>
                  We may update these terms from time to time. The updated version will be
                  posted on this page with a revised "Last updated" date. Continued use of
                  the app after changes take effect constitutes acceptance of the new terms.
                </p>
              </div>
            </Section>

            <Section heading="Termination">
              <div className="tromme-body">
                <p>
                  The license granted in these terms ends automatically if you fail to
                  comply with any of them. You may stop using the app and delete it from
                  your devices at any time.
                </p>
              </div>
            </Section>

            <Section heading="Contact">
              <div className="tromme-body">
                <p>
                  Questions about these terms? Reach out at{' '}
                  <a href="mailto:support@tromme.app">support@tromme.app</a>.
                </p>
              </div>
            </Section>

          </div>
        </section>
    </Layout>
  );
}

/* ───── Components ───── */

function Section({ heading, children }) {
  return (
    <div>
      <h2 className="section-heading">{heading}</h2>
      {children}
    </div>
  );
}
