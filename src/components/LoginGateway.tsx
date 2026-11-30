import { FormEvent, useState } from 'react';
import { Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface LoginGatewayProps {
  onLoginSuccess: (displayAlias: string) => void;
}

export function LoginGateway({ onLoginSuccess }: LoginGatewayProps) {
  const [alias, setAlias] = useState('');
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedAlias = alias.trim();
    const trimmedPasscode = passcode.trim();

    if (!trimmedAlias || !trimmedPasscode) {
      setErrorMessage('Please enter a study alias and demo passcode, or continue as a guest learner.');
      return;
    }

    setErrorMessage('');
    onLoginSuccess(trimmedAlias);
  };

  const handleFillDemo = () => {
    setAlias('PTC_Student_01');
    setPasscode('cyber-demo-2026');
    setErrorMessage('');
  };

  const handleGuestAccess = () => {
    setErrorMessage('');
    onLoginSuccess('Guest Learner');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 hc-surface">
      <header className="border-b border-emerald-900/10 bg-white hc-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
          <div className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/aistudio/image_e8daab68.png"
              alt="Pateros Technological College Logo"
              className="h-9 w-9 rounded-full object-contain"
            />
            <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap">
              Pateros Technological College
            </span>
          </div>
          <span className="text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0 hc-muted">
            Portal Access Gateway
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-10 lg:py-12">
        <div className="grid w-full items-stretch gap-10 lg:grid-cols-12">
          {/* Login Form Column */}
          <section
            aria-labelledby="login-gateway-heading"
            className="flex flex-col justify-center rounded-xl border border-emerald-900/15 bg-white p-6 sm:p-10 lg:col-span-6 hc-surface"
          >
            <div className="flex items-center gap-3.5 border-b border-emerald-900/10 pb-5">
              <img
                src="/assets/aistudio/image_e8daab68.png"
                alt="Official seal of Pateros Technological College"
                className="h-14 w-14 shrink-0 rounded-full object-contain"
              />
              <div>
                <p className="text-sm font-semibold text-emerald-900">
                  Pateros Technological College
                </p>
                <p className="text-xs text-slate-600 hc-muted">
                  Taguig City, Philippines · Cybersecurity Awareness Portal
                </p>
              </div>
            </div>

            <h1
              id="login-gateway-heading"
              className="mt-6 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance"
            >
              Sign In Before Entering the Portal
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 hc-muted">
              Access interactive guides on online scams, phishing defense, password safety,
              identity protection, and cyberbullying prevention.
            </p>

            {/* Ethical Data Privacy Guardrail */}
            <div className="mt-6 rounded-lg border border-emerald-700/25 bg-emerald-50/70 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-emerald-950">
                    Ethical Sign-In Notice (No Real Passwords Collected)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    To uphold cybersecurity and data-minimization ethics, please use a study alias
                    or guest access—never enter your real personal password or sensitive details.
                    Nothing is stored or sent to an external server.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="portal-alias" className="block text-xs font-semibold text-slate-900">
                  Study Alias or Username
                </label>
                <input
                  id="portal-alias"
                  type="text"
                  value={alias}
                  onChange={(e) => setAlias(e.target.value)}
                  placeholder="e.g., PTC_Student_01"
                  autoComplete="off"
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="portal-passcode"
                    className="block text-xs font-semibold text-slate-900"
                  >
                    Demo Access Passcode
                  </label>
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="text-xs font-medium text-emerald-700 hover:text-emerald-800 hover:underline hover:underline-offset-4"
                  >
                    Fill Demo Credentials
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <input
                    id="portal-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter a practice passcode"
                    autoComplete="off"
                    className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    aria-label={showPasscode ? 'Hide demo passcode' : 'Show demo passcode'}
                    className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-emerald-50 hover:text-emerald-900"
                  >
                    {showPasscode ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  <span>Sign In to Portal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleGuestAccess}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-emerald-700/30 bg-white px-5 py-2.5 text-sm font-medium text-emerald-900 transition-colors hover:bg-emerald-50 whitespace-nowrap"
                >
                  Continue as Guest
                </button>
              </div>
            </form>
          </section>

          {/* Editorial Visual Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <ResilientImage
              src="/assets/aistudio/image_34306717.png"
              alt="Pateros Technological College main campus entrance building in Taguig City"
              caption="Fig. 0 — Pateros Technological College campus entrance. Verified portal access protects student and institutional digital systems."
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-emerald-900/10 bg-white hc-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-end px-6 py-4">
          <p className="text-xs font-semibold tracking-wide text-emerald-900 hc-muted">
            JOHN KENNETH M CABRISTANTE
          </p>
        </div>
      </footer>
    </div>
  );
}
