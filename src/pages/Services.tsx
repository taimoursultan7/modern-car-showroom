export default function Services() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">Services</h1>
        <p className="max-w-2xl text-xs text-slate-500 dark:text-slate-400">
          Beyond the purchase, LuxDrive delivers a suite of ownership services from finance to collection management.
        </p>
      </header>
      <section className="grid gap-6 md:grid-cols-3 text-xs">
        {[
          {
            title: "Acquisition & Trade-In",
            body: "Expert valuation of your current vehicle and discreet sourcing of rare allocations.",
          },
          {
            title: "Finance & Insurance",
            body: "Tailored loan, lease and protection products aligned with your tax and ownership goals.",
          },
          {
            title: "Concierge Ownership",
            body: "Seasonal tyre swaps, detailing, storage and logistics managed by a single point of contact.",
          },
        ].map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
          >
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">{s.title}</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">{s.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
