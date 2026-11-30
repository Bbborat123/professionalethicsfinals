import { useState } from 'react';
import { CheckSquare, Square, RotateCcw } from 'lucide-react';
import { THREAT_TOPICS, CYBER_TIPS } from '../data/cybersecurityContent';

type TipFilter = 'All' | 'Passwords & MFA' | 'Scam Defense' | 'Device & Wi-Fi' | 'Online Conduct';

const TIP_FILTERS: TipFilter[] = [
  'All',
  'Passwords & MFA',
  'Scam Defense',
  'Device & Wi-Fi',
  'Online Conduct'
];

export function ThreatsAndScamsSection() {
  const [activeThreatIdx, setActiveThreatIdx] = useState(0);
  const [tipFilter, setTipFilter] = useState<TipFilter>('All');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const activeThreat = THREAT_TOPICS[activeThreatIdx] ?? THREAT_TOPICS[0];

  const visibleTips =
    tipFilter === 'All' ? CYBER_TIPS : CYBER_TIPS.filter((tip) => tip.domain === tipFilter);
  const checkedCount = CYBER_TIPS.filter((tip) => checkedIds[tip.id]).length;

  const toggleTip = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section
      id="threats-scams"
      aria-labelledby="threats-scams-heading"
      className="border-b border-emerald-900/10 bg-emerald-50/35 py-20 hc-subtle-bg"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-800 hc-muted">
            Online Threat Awareness · Scams, Phishing, Identity Theft &amp; Cyberbullying
          </p>
          <h2
            id="threats-scams-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance"
          >
            Recognizing Common Cybersecurity Threats
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 hc-muted">
            Most cyber incidents succeed not by breaking encryption, but by exploiting trust,
            urgency, or unguarded personal information. Explore the four primary digital threats
            below and review practical steps to defend against each.
          </p>
        </div>

        {/* Four-Threat Interactive Explorer */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Cybersecurity Threat Categories"
            className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {THREAT_TOPICS.map((topic, index) => {
              const isSelected = index === activeThreatIdx;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveThreatIdx(index)}
                  className={`flex min-h-[60px] flex-col justify-center rounded-lg border px-5 py-4 text-left transition-colors ${
                    isSelected
                      ? 'border-emerald-700 bg-white text-slate-900 shadow-xs'
                      : 'border-emerald-900/15 bg-white/85 text-slate-700 hover:bg-white'
                  } hc-surface`}
                >
                  <span className="flex items-center justify-between gap-2 text-xs text-slate-500 hc-muted">
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                      {topic.number}
                    </span>
                    <span>{topic.category}</span>
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-slate-900">
                    {topic.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeThreat.title}
            className="flex flex-col justify-between rounded-xl border border-emerald-900/15 bg-white p-6 sm:p-8 lg:col-span-7 hc-surface"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 hc-muted">
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  Threat {activeThreat.number} of 0{THREAT_TOPICS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeThreat.category}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">
                {activeThreat.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-slate-600 hc-muted">
                {activeThreat.summary}
              </p>

              <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-amber-800">Common Attack Tactics</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 hc-muted">
                    {activeThreat.commonTactics.map((tactic) => (
                      <li key={tactic} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-slate-400 pt-1">•</span>
                        <span>{tactic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-emerald-800">Protective Responses</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 hc-muted">
                    {activeThreat.defenseSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-emerald-700 pt-1">✓</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500 hc-muted">
              <span className="font-semibold text-slate-800">Legal Context: </span>
              <span>{activeThreat.legalContext}</span>
            </div>
          </div>
        </div>

        {/* Cybersecurity Tips & Self-Audit Checklist */}
        <div className="mt-16 rounded-xl border border-emerald-900/15 bg-white p-6 sm:p-8 hc-surface">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 hc-muted">
                Interactive Security Checklist ·{' '}
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {checkedCount} / {CYBER_TIPS.length}
                </span>{' '}
                practiced
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">
                Everyday Cybersecurity Tips &amp; Guides
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Filter cybersecurity tips"
                className="flex flex-wrap gap-1 rounded-lg bg-emerald-50 p-1 hc-subtle-bg"
              >
                {TIP_FILTERS.map((option) => {
                  const active = tipFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTipFilter(option)}
                      className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCheckedIds({})}
                disabled={checkedCount === 0}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {visibleTips.map((tip) => {
              const isChecked = Boolean(checkedIds[tip.id]);
              return (
                <li key={tip.id}>
                  <button
                    type="button"
                    onClick={() => toggleTip(tip.id)}
                    aria-pressed={isChecked}
                    className={`flex h-full w-full items-start gap-4 rounded-lg border p-5 text-left transition-colors ${
                      isChecked
                        ? 'border-emerald-700/40 bg-emerald-50/60'
                        : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                    } hc-surface`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckSquare className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-400" aria-hidden="true" />
                      )}
                    </span>
                    <span className="flex-1">
                      <span className="flex flex-wrap items-center gap-2 text-xs text-slate-500 hc-muted">
                        <span>{tip.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tip.priority}</span>
                        {isChecked && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-emerald-800">Practiced</span>
                          </>
                        )}
                      </span>
                      <span className="mt-1.5 block text-sm font-semibold text-slate-900">
                        {tip.title}
                      </span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-slate-600 hc-muted">
                        {tip.guidance}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
