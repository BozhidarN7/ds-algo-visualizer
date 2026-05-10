import React from 'react';

export type HelpControlItem = {
  label: string;
  description: string;
};

export type HelpShortcutItem = {
  keys: string;
  description: string;
};

export type VisualizerHelpPanelProps = {
  title: string;
  description: string;
  controls: HelpControlItem[];
  shortcuts?: HelpShortcutItem[];
};

export function VisualizerHelpPanel({
  title,
  description,
  controls,
  shortcuts = [],
}: VisualizerHelpPanelProps) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-3">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
      </div>

      <div className="space-y-4">
        <section>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Controls
          </h3>
          <ul className="mt-2 space-y-2">
            {controls.map((control) => (
              <li key={control.label} className="text-sm text-slate-700 dark:text-slate-200">
                <span className="font-medium text-slate-900 dark:text-slate-100">{control.label}:</span>{' '}
                {control.description}
              </li>
            ))}
          </ul>
        </section>

        {shortcuts.length > 0 && (
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Keyboard shortcuts
            </h3>
            <ul className="mt-2 space-y-2">
              {shortcuts.map((shortcut) => (
                <li key={shortcut.keys} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <kbd className="min-w-16 rounded border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    {shortcut.keys}
                  </kbd>
                  <span>{shortcut.description}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </aside>
  );
}
