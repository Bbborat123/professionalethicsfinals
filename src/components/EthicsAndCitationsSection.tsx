import { CYBER_ETHICS_PRINCIPLES, CYBER_CITATIONS } from '../data/cybersecurityContent';
import { ResilientImage } from './ResilientImage';

export function EthicsAndCitationsSection() {
  return (
    <section
      id="ethics-citations"
      aria-labelledby="ethics-citations-heading"
      className="bg-emerald-50/35 py-20 hc-subtle-bg"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ResilientImage
              src="/assets/aistudio/image_34306717.png"
              alt="Pateros Technological College campus facade and entrance ramp"
              caption="Fig. 2 — Ethical software design upholds institutional accountability, privacy, and accessibility for the PTC community."
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium text-emerald-800 hc-muted">
              Professional Ethics Framework · Accountability &amp; Trust
            </p>
            <h2
              id="ethics-citations-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance"
            >
              Ethical Principles Applied in Building This Platform
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 hc-muted">
              Building a cybersecurity website carries heightened ethical responsibility. From
              designing a login gateway that never harvests real passwords to eliminating external
              trackers, every technical decision reflects professional IT ethics.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CYBER_ETHICS_PRINCIPLES.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-emerald-900/15 bg-white p-6 hc-surface"
            >
              <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                {item.number}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                {item.principle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 hc-muted">
                {item.implementation}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 hc-surface">
            <p className="text-xs font-medium text-slate-500 hc-muted">
              Privacy &amp; Security Verification
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-900">
              How This Website Protects Visitor Data
            </h3>
            <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200 text-sm">
              <div className="grid gap-2 py-3.5 sm:grid-cols-3">
                <dt className="font-semibold text-slate-900">Login Gateway</dt>
                <dd className="text-slate-600 sm:col-span-2 hc-muted">
                  Uses local study aliases or guest access only; warns visitors never to type real passwords or sensitive personal info.
                </dd>
              </div>
              <div className="grid gap-2 py-3.5 sm:grid-cols-3">
                <dt className="font-semibold text-slate-900">Passphrase Evaluator</dt>
                <dd className="text-slate-600 sm:col-span-2 hc-muted">
                  Evaluates sample passphrases strictly inside browser memory with zero network calls or logging.
                </dd>
              </div>
              <div className="grid gap-2 py-3.5 sm:grid-cols-3">
                <dt className="font-semibold text-slate-900">Trackers &amp; Cookies</dt>
                <dd className="text-slate-600 sm:col-span-2 hc-muted">
                  Zero third-party cookies, ad pixels, or behavioral profiling scripts are loaded.
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 hc-surface">
            <p className="text-xs font-medium text-slate-500 hc-muted">
              Academic Honesty · Mandatory Transparency
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-900">
              AI Use Disclosure
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 hc-muted">
              In compliance with Professional Ethics requirements on responsible AI use, AI tools
              assisted with drafting React components, responsive styling, and generating custom
              editorial illustrations.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 hc-muted">
              All NIST password guidance, phishing verification criteria, statutory citations, and
              ethical safeguards were reviewed and verified to ensure accuracy and safe handling.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 hc-surface">
          <div className="border-b border-slate-200 pb-5">
            <p className="text-xs font-medium text-slate-500 hc-muted">
              Intellectual Property &amp; Attribution
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-slate-900">
              References &amp; Citations
            </h3>
          </div>

          <ol className="mt-4 divide-y divide-slate-200">
            {CYBER_CITATIONS.map((citation) => (
              <li key={citation.number} className="grid gap-3 py-4 sm:grid-cols-12">
                <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums sm:col-span-1">
                  [{citation.number}]
                </span>
                <div className="sm:col-span-11">
                  <p className="text-sm font-semibold text-slate-900">
                    {citation.authorOrOrg} ({citation.year}).{' '}
                    <span className="italic">{citation.title}</span>.
                  </p>
                  <p className="mt-1 text-xs text-slate-500 hc-muted">{citation.source}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                    {citation.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
