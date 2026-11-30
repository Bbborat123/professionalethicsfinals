import { useState } from 'react';
import { CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { PHISHING_SAMPLES } from '../data/cybersecurityContent';

export function PhishingInspectorSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [verdicts, setVerdicts] = useState<Record<string, 'scam' | 'legit'>>({});

  const activeSample = PHISHING_SAMPLES[selectedIdx] ?? PHISHING_SAMPLES[0];
  const userVerdict = verdicts[activeSample.id];
  const expectedVerdict = activeSample.isScam ? 'scam' : 'legit';
  const isCorrectVerdict = userVerdict === expectedVerdict;

  const handleChooseVerdict = (choice: 'scam' | 'legit') => {
    setVerdicts((prev) => ({
      ...prev,
      [activeSample.id]: choice
    }));
  };

  return (
    <section
      id="phishing-lab"
      aria-labelledby="phishing-lab-heading"
      className="border-b border-emerald-900/10 bg-emerald-50/35 py-20 hc-subtle-bg"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-800 hc-muted">
            Interactive Lab · Scam &amp; Phishing Detection
          </p>
          <h2
            id="phishing-lab-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance"
          >
            Inspect Messages Before You Click or Reply
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 hc-muted">
            Select a sample message below, inspect its real sender address and link destination,
            and decide whether it is a legitimate communication or an online scam.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div
          role="tablist"
          aria-label="Phishing and Scam Sample Cases"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PHISHING_SAMPLES.map((sample, index) => {
            const active = index === selectedIdx;
            return (
              <button
                key={sample.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(index)}
                className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-emerald-900/15 bg-white text-slate-700 hover:bg-emerald-50'
                }`}
              >
                {sample.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Simulated Message Card */}
          <div className="rounded-xl border border-emerald-900/15 bg-white p-6 sm:p-8 lg:col-span-7 hc-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 text-xs text-slate-500 hc-muted">
              <span>Channel: {activeSample.channel}</span>
              <span>Simulated safe preview · External links disabled</span>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <p>
                <span className="font-semibold text-slate-900">Display Sender: </span>
                <span className="text-slate-700 hc-muted">{activeSample.senderDisplay}</span>
              </p>
              <p>
                <span className="font-semibold text-slate-900">Actual Address / Account: </span>
                <span className="font-mono text-xs text-emerald-800">{activeSample.senderActual}</span>
              </p>
              <p>
                <span className="font-semibold text-slate-900">Subject: </span>
                <span className="text-slate-800">{activeSample.subjectOrHeader}</span>
              </p>
            </div>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5 hc-subtle-bg">
              <p className="text-sm leading-relaxed text-slate-700 hc-muted">
                {activeSample.bodyText}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3 text-xs">
                <p className="text-slate-600 hc-muted">
                  <span className="font-semibold text-slate-900">Shown link text: </span>
                  <span className="underline">{activeSample.linkDisplay}</span>
                </p>
                <p className="mt-1 text-slate-600 hc-muted">
                  <span className="font-semibold text-slate-900">Actual target URL: </span>
                  <span className="font-mono text-slate-800">{activeSample.linkActual}</span>
                </p>
              </div>
            </div>

            {/* User Verdict Buttons */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold text-slate-900">Your Assessment</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleChooseVerdict('scam')}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    userVerdict === 'scam'
                      ? 'border-amber-700 bg-amber-50 text-amber-900'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Flag as Phishing / Scam</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleChooseVerdict('legit')}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    userVerdict === 'legit'
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Verify as Legitimate</span>
                </button>
              </div>

              {userVerdict && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-lg border p-4 ${
                    isCorrectVerdict
                      ? 'border-emerald-700/40 bg-emerald-50/70'
                      : 'border-amber-700/40 bg-amber-50/70'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-900">
                    {isCorrectVerdict ? 'Accurate Verdict' : 'Review Signal Clues'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activeSample.verdictExplanation}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Technical Clue Breakdown */}
          <aside
            aria-label="Message Verification Clues"
            className="rounded-xl border border-emerald-900/15 bg-white p-6 sm:p-8 lg:col-span-5 hc-surface"
          >
            <p className="font-mono text-xs font-medium text-emerald-700">
              Four-Point Verification Checklist
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
              Technical Signals in This Message
            </h3>

            <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm">
              <div className="py-4">
                <dt className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>01. Sender Identity</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  {activeSample.clues.senderCheck}
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>02. Link &amp; Destination</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  {activeSample.clues.linkCheck}
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>03. Emotional Urgency</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  {activeSample.clues.urgencyCheck}
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <AlertTriangle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>04. Sensitive Requests</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                  {activeSample.clues.requestCheck}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
