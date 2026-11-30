interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSignOut: () => void;
}

export function Footer({ onNavigate, onSignOut }: FooterProps) {
  return (
    <footer className="border-t border-emerald-900/10 bg-white py-12 hc-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <img
            src="/assets/aistudio/image_e8daab68.png"
            alt="Pateros Technological College Logo"
            className="h-11 w-11 shrink-0 rounded-full object-contain"
          />
          <div>
            <p className="font-display text-base font-semibold text-slate-900">
              Pateros Technological College
            </p>
            <p className="mt-0.5 text-xs text-slate-500 hc-muted">
              Taguig City, Philippines · Professional Ethics Final Project · Zero Tracking &amp; Zero Real-Credential Collection
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 hc-muted"
        >
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="hover:text-emerald-800 hover:underline hover:underline-offset-4"
          >
            Introduction
          </a>
          <a
            href="#threats-scams"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('threats-scams');
            }}
            className="hover:text-emerald-800 hover:underline hover:underline-offset-4"
          >
            Threats &amp; Scams
          </a>
          <a
            href="#password-guide"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('password-guide');
            }}
            className="hover:text-emerald-800 hover:underline hover:underline-offset-4"
          >
            Password Guide
          </a>
          <a
            href="#phishing-lab"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('phishing-lab');
            }}
            className="hover:text-emerald-800 hover:underline hover:underline-offset-4"
          >
            Phishing Lab
          </a>
          <a
            href="#cyber-quiz"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('cyber-quiz');
            }}
            className="hover:text-emerald-800 hover:underline hover:underline-offset-4"
          >
            Cyber Quiz
          </a>
          <button
            type="button"
            onClick={onSignOut}
            className="font-medium text-emerald-700 hover:text-emerald-900 hover:underline hover:underline-offset-4"
          >
            Return to Login
          </button>
        </nav>
      </div>
    </footer>
  );
}
