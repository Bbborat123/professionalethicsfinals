import { useMemo, useState } from 'react';
import { Eye, EyeOff, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { PASSWORD_COMPARISONS } from '../data/cybersecurityContent';
import { ResilientImage } from './ResilientImage';

interface PassphraseAssessment {
  score: number;
  label: 'Too Short' | 'Moderate' | 'Strong' | 'Resilient';
  checks: {
    length14: boolean;
    hasMixedCase: boolean;
    hasDigitOrSymbol: boolean;
    noCommonPattern: boolean;
  };
  feedback: string;
}

const COMMON_WEAK_FRAGMENTS = ['password', '123456', 'qwerty', 'admin', 'letmein', 'welcome'];

function evaluatePassphrase(input: string): PassphraseAssessment {
  const lower = input.toLowerCase();
  const length14 = input.length >= 14;
  const hasMixedCase = /[a-z]/.test(input) && /[A-Z]/.test(input);
  const hasDigitOrSymbol = /[0-9]/.test(input) || /[^A-Za-z0-9\s]/.test(input);
  const noCommonPattern =
    input.length > 0 && !COMMON_WEAK_FRAGMENTS.some((frag) => lower.includes(frag));

  let score = 0;
  if (input.length >= 8) score += 1;
  if (length14) score += 2;
  if (hasMixedCase) score += 1;
  if (hasDigitOrSymbol) score += 1;
  if (!noCommonPattern && input.length > 0) score = Math.max(1, score - 2);

  if (input.length < 8) {
    return {
      score: 1,
      label: 'Too Short',
      checks: { length14, hasMixedCase, hasDigitOrSymbol, noCommonPattern },
      feedback: 'Increase length to at least 14 characters using unrelated words or a generator.'
    };
  }
  if (score <= 2) {
    return {
      score: 2,
      label: 'Moderate',
      checks: { length14, hasMixedCase, hasDigitOrSymbol, noCommonPattern },
      feedback: 'Avoid predictable words and expand to 14+ characters for stronger brute-force resistance.'
    };
  }
  if (score <= 4) {
    return {
      score: 3,
      label: 'Strong',
      checks: { length14, hasMixedCase, hasDigitOrSymbol, noCommonPattern },
      feedback: 'Good length and structure. Pair with app-based MFA or a hardware key.'
    };
  }
  return {
    score: 4,
    label: 'Resilient',
    checks: { length14, hasMixedCase, hasDigitOrSymbol, noCommonPattern },
    feedback: 'Resilient length and variety. Keep it unique to a single account.'
  };
}

export function PasswordSafetySection() {
  const [samplePassphrase, setSamplePassphrase] = useState('');
  const [showSample, setShowSample] = useState(false);

  const assessment = useMemo(() => evaluatePassphrase(samplePassphrase), [samplePassphrase]);

  return (
    <section
      id="password-guide"
      aria-labelledby="password-guide-heading"
      className="border-b border-slate-200 bg-white py-20 hc-surface"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-slate-500 hc-muted">
              Credential Hygiene · NIST SP 800-63B Standards
            </p>
            <h2
              id="password-guide-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance"
            >
              Password Safety &amp; Multi-Factor Defense
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 hc-muted">
              Modern credential security prioritizes passphrase length, strict uniqueness across
              accounts, and phishing-resistant Multi-Factor Authentication (MFA) over hard-to-remember
              symbol tricks.
            </p>

            {/* Interactive Local Passphrase Lab */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 hc-subtle-bg">
              <div className="flex items-start gap-2.5 text-xs text-amber-800">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Practice Safely:</strong> Type a made-up sample passphrase only—never enter
                  your real personal password. Evaluation runs 100% locally in memory.
                </span>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="practice-passphrase"
                  className="block text-xs font-semibold text-slate-900"
                >
                  Interactive Passphrase Evaluator
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="practice-passphrase"
                    type={showSample ? 'text' : 'password'}
                    value={samplePassphrase}
                    onChange={(e) => setSamplePassphrase(e.target.value)}
                    placeholder="Try a 4-word sample like Cedar-Lantern-River-84"
                    autoComplete="off"
                    className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSample((prev) => !prev)}
                    aria-label={showSample ? 'Hide sample passphrase' : 'Show sample passphrase'}
                    className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    {showSample ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-slate-600 hc-muted">
                  Length:{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {samplePassphrase.length}
                  </span>{' '}
                  characters
                </span>
                <span className="font-semibold text-slate-900">
                  {samplePassphrase.length === 0 ? 'Waiting for sample' : assessment.label}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-2 grid grid-cols-4 gap-1.5"
              >
                {[1, 2, 3, 4].map((step) => {
                  const active = samplePassphrase.length > 0 && assessment.score >= step;
                  let barColor = 'bg-slate-200';
                  if (active) {
                    barColor =
                      assessment.score <= 1
                        ? 'bg-red-600'
                        : assessment.score === 2
                          ? 'bg-amber-600'
                          : 'bg-emerald-700';
                  }
                  return <div key={step} className={`h-1.5 rounded-full ${barColor}`} />;
                })}
              </div>

              {samplePassphrase.length > 0 && (
                <div className="mt-4 space-y-2 border-t border-slate-200 pt-3">
                  <p className="text-xs leading-relaxed text-slate-700 hc-muted">
                    {assessment.feedback}
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 hc-muted">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          assessment.checks.length14 ? 'text-emerald-700' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>14+ characters</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          assessment.checks.hasMixedCase ? 'text-emerald-700' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Upper &amp; lowercase</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          assessment.checks.hasDigitOrSymbol ? 'text-emerald-700' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Number or symbol</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          assessment.checks.noCommonPattern ? 'text-emerald-700' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>No common leaked word</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResilientImage
              src="/src/assets/images/guide_data_stewardship_1796033427932.jpg"
              alt="Matte metallic hardware security key, linen-bound notebook, eyeglasses, and glass prism on a slate desk"
              caption="Fig. 1 — Pairing unique passphrases with a physical FIDO2 security key or authenticator app prevents credential phishing."
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>
        </div>

        {/* Modern Password Standards vs Outdated Myths */}
        <div className="mt-16 overflow-x-auto rounded-xl border border-slate-200 bg-white hc-surface">
          <table className="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hc-subtle-bg">
                <th scope="col" className="px-5 py-4">
                  Authentication Practice
                </th>
                <th scope="col" className="px-5 py-4 text-emerald-800">
                  Modern Security Standard
                </th>
                <th scope="col" className="px-5 py-4 text-amber-800">
                  Outdated Myth to Avoid
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {PASSWORD_COMPARISONS.map((row) => (
                <tr key={row.practice} className="align-top">
                  <th scope="row" className="px-5 py-4 font-semibold text-slate-900">
                    {row.practice}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-slate-600 hc-muted">
                    {row.recommendedStandard}
                  </td>
                  <td className="px-5 py-4 leading-relaxed text-slate-600 hc-muted">
                    {row.outdatedMyth}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
