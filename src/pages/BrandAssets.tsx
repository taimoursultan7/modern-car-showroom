export default function BrandAssets() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">Brand Assets</h1>
        <p className="max-w-2xl text-xs text-slate-500 dark:text-slate-400">
          Official LuxDrive Motors brand identity, logo variations and usage guidelines for partners and media.
        </p>
      </header>

      {/* Logo Showcase */}
      <section className="space-y-6">
        <h2 className="text-lg font-semibold">Official Logos</h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Full Logo */}
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 p-4 dark:from-slate-800 dark:to-slate-900">
              <img 
                src="/images/luxdrive-full-logo.jpg" 
                alt="LuxDrive Motors Full Logo" 
                className="h-20 max-w-full object-contain"
              />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Full Logo</h3>
            <p className="mt-1 text-xs text-slate-500">Horizontal layout with icon and text</p>
            <p className="mt-2 text-[11px] text-slate-400">Primary usage: Headers, hero sections</p>
          </div>

          {/* Icon Logo */}
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 p-4 dark:from-slate-800 dark:to-slate-900">
              <img 
                src="/images/luxdrive-icon.jpg" 
                alt="LuxDrive Motors Icon" 
                className="h-24 w-24 rounded-lg object-cover shadow-lg"
              />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Icon Logo</h3>
            <p className="mt-1 text-xs text-slate-500">Square emblem format</p>
            <p className="mt-2 text-[11px] text-slate-400">Primary usage: Favicon, app icons, avatars</p>
          </div>

          {/* Standard Logo */}
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 p-4 dark:from-slate-800 dark:to-slate-900">
              <img 
                src="/images/luxdrive-logo.jpg" 
                alt="LuxDrive Motors Logo" 
                className="h-20 max-w-full object-contain"
              />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Standard Logo</h3>
            <p className="mt-1 text-xs text-slate-500">Primary brand mark</p>
            <p className="mt-2 text-[11px] text-slate-400">Primary usage: General branding, documents</p>
          </div>
        </div>
      </section>

      {/* Brand Colors */}
      <section className="space-y-6">
        <h2 className="text-lg font-semibold">Brand Colors</h2>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-3 h-20 rounded-lg bg-sky-500 shadow-lg"></div>
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">Primary Sky</p>
            <p className="mt-1 text-[11px] font-mono text-slate-500">#0ea5e9</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-3 h-20 rounded-lg bg-slate-950 shadow-lg"></div>
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">Dark Slate</p>
            <p className="mt-1 text-[11px] font-mono text-slate-500">#020617</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-3 h-20 rounded-lg bg-white shadow-lg ring-1 ring-slate-200"></div>
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">Pure White</p>
            <p className="mt-1 text-[11px] font-mono text-slate-500">#ffffff</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-3 h-20 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 shadow-lg"></div>
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">Gradient Accent</p>
            <p className="mt-1 text-[11px] font-mono text-slate-500">Sky → Indigo</p>
          </div>
        </div>
      </section>

      {/* Usage Guidelines */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-lg font-semibold">Usage Guidelines</h2>
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50">Clear Space</h3>
            <p>Maintain minimum clear space around the logo equal to the height of the "L" letterform.</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50">Minimum Size</h3>
            <p>Full logo: 120px width minimum. Icon logo: 32px × 32px minimum.</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50">Don'ts</h3>
            <ul className="ml-4 mt-1 list-disc space-y-1">
              <li>Do not alter the logo colors</li>
              <li>Do not rotate or distort the logo</li>
              <li>Do not add effects, shadows or outlines</li>
              <li>Do not place on busy or low-contrast backgrounds</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-500/10 to-indigo-500/10 p-8 text-center shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Need Brand Assets?</h2>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
          For official brand assets in various formats (PNG, SVG, EPS), please contact our marketing team.
        </p>
        <a
          href="/contact"
          className="mt-4 inline-block rounded-full bg-sky-500 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md transition hover:bg-sky-400"
        >
          Contact Marketing
        </a>
      </section>
    </div>
  );
}
