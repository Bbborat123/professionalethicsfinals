import { useState } from 'react';
import { Type, Contrast, Keyboard, LogOut } from 'lucide-react';

interface AccessibilityBarProps {
  sessionAlias: string;
  onSignOut: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
}

export function AccessibilityBar({
  sessionAlias,
  onSignOut,
  largeText,
  onToggleLargeText,
  highContrast,
  onToggleHighContrast
}: AccessibilityBarProps) {
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false);

  return (
    <section
      aria-label="Session Status and Accessibility Controls"
      className="border-y border-emerald-900/10 bg-emerald-50/40 hc-surface"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 hc-muted">
          <span>
            Signed in as <strong className="font-semibold text-emerald-950">{sessionAlias}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>Local session only</span>
          <span aria-hidden="true">·</span>
          <span>Zero tracking cookies</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              largeText
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-emerald-900/15 bg-white text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{largeText ? 'Text Size: Large' : 'Text Size: Standard'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleHighContrast}
            aria-pressed={highContrast}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              highContrast
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-emerald-900/15 bg-white text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{highContrast ? 'High Contrast: On' : 'High Contrast: Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowKeyboardHelp((prev) => !prev)}
            aria-expanded={showKeyboardHelp}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-900/15 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-emerald-50 whitespace-nowrap shrink-0"
          >
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Keyboard Guide</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-900/15 bg-white px-3.5 py-1.5 text-xs font-medium text-emerald-900 transition-colors hover:bg-emerald-50 whitespace-nowrap shrink-0"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Login</span>
          </button>
        </div>
      </div>

      {showKeyboardHelp && (
        <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 hc-subtle-bg">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-700 hc-muted">
            <span>
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-900">
                Tab
              </kbd>{' '}
              Move forward across links and controls
            </span>
            <span>
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-900">
                Shift + Tab
              </kbd>{' '}
              Move backward
            </span>
            <span>
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-900">
                Enter
              </kbd>{' '}
              or{' '}
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-900">
                Space
              </kbd>{' '}
              Activate tabs, checklist items, or quiz answers
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
