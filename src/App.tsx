import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LoginGateway } from './components/LoginGateway';
import { Header } from './components/Header';
import { AccessibilityBar } from './components/AccessibilityBar';
import { ResilientImage } from './components/ResilientImage';
import { ThreatsAndScamsSection } from './components/ThreatsAndScamsSection';
import { PasswordSafetySection } from './components/PasswordSafetySection';
import { PhishingInspectorSection } from './components/PhishingInspectorSection';
import { CyberQuizSection } from './components/CyberQuizSection';
import { EthicsAndCitationsSection } from './components/EthicsAndCitationsSection';
import { Footer } from './components/Footer';

export default function App() {
  const [sessionAlias, setSessionAlias] = useState<string | null>(null);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-scale-large');
    } else {
      root.classList.remove('text-scale-large');
    }
  }, [largeText]);

  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [highContrast]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!sessionAlias) {
    return (
      <LoginGateway
        onLoginSuccess={(alias) => {
          setSessionAlias(alias);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 hc-surface">
      <Header onNavigate={scrollToSection} />

      <main id="main-content">
        {/* Cybersecurity Introduction Homepage */}
        <section
          id="overview"
          aria-labelledby="hero-heading"
          className="bg-white pb-16 pt-12 sm:pt-16 hc-surface"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-stretch gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/aistudio/image_e8daab68.png"
                    alt="Pateros Technological College Seal"
                    className="h-11 w-11 shrink-0 rounded-full object-contain"
                  />
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">
                      Pateros Technological College · Taguig City, Philippines
                    </p>
                    <p className="text-xs text-slate-500 hc-muted">
                      Cybersecurity Awareness · Professional Ethics Project
                    </p>
                  </div>
                </div>

                <h1
                  id="hero-heading"
                  className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl text-balance"
                >
                  Defend Against Online Scams, Phishing, and Identity Theft
                </h1>

                <p className="mt-5 text-base leading-relaxed text-slate-600 hc-muted">
                  The Pateros Technological College Cybersecurity Awareness Portal helps students,
                  everyday internet users, and aspiring IT practitioners recognize deceptive scams,
                  strengthen password hygiene, respond to cyberbullying responsibly, and apply
                  ethical security practices.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('threats-scams')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Threats &amp; Scams</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('phishing-lab')}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-emerald-700/30 bg-white px-5 py-2.5 text-sm font-medium text-emerald-900 transition-colors hover:bg-emerald-50 whitespace-nowrap shrink-0"
                  >
                    Open Phishing Lab
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ResilientImage
                  src="/assets/aistudio/image_cb4e4fed.png"
                  alt="Pateros Technological College students gathered inside the campus hall for an orientation seminar"
                  caption="Fig. 0 — Empowering Pateros Technological College students with practical digital defense and ethical awareness (Photo: PTC Multimedia Network)."
                  aspectClass="aspect-[4/3] lg:h-full"
                />
              </div>
            </div>

            {/* Four-Column Purpose & Scope Strip */}
            <div className="mt-12 grid gap-6 border-t border-emerald-900/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="font-mono text-xs font-medium text-emerald-700">01 · Purpose</p>
                <h2 className="mt-1.5 text-sm font-semibold text-slate-900">
                  Proactive Cyber Defense
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  Turns abstract threat alerts into clear, verifiable checks anyone can apply before
                  clicking or sharing.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs font-medium text-emerald-700">02 · Target Audience</p>
                <h2 className="mt-1.5 text-sm font-semibold text-slate-900">
                  PTC Students &amp; Netizens
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  Designed for campus learners, online shoppers, and junior developers securing
                  digital portals.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs font-medium text-emerald-700">03 · Core Coverage</p>
                <h2 className="mt-1.5 text-sm font-semibold text-slate-900">
                  Scams, Passwords &amp; Conduct
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  Addresses phishing, smishing, password safety, identity theft, and cyberbullying
                  prevention.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs font-medium text-emerald-700">04 · Ethical Pledge</p>
                <h2 className="mt-1.5 text-sm font-semibold text-slate-900">
                  Zero Credential Harvesting
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  Login gateway and passphrase evaluator run strictly in local memory—no real
                  passwords collected.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AccessibilityBar
          sessionAlias={sessionAlias}
          onSignOut={() => {
            setSessionAlias(null);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          largeText={largeText}
          onToggleLargeText={() => setLargeText((prev) => !prev)}
          highContrast={highContrast}
          onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        />

        <ThreatsAndScamsSection />
        <PasswordSafetySection />
        <PhishingInspectorSection />
        <CyberQuizSection />
        <EthicsAndCitationsSection />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSignOut={() => {
          setSessionAlias(null);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    </div>
  );
}
