export default function About() {
  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex items-center gap-4">
          <img 
            src="/images/luxdrive-full-logo.jpg" 
            alt="LuxDrive Motors Logo" 
            className="h-16 rounded-xl object-contain shadow-lg"
          />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">About LuxDrive Motors</h1>
        <p className="max-w-2xl text-xs text-slate-500 dark:text-slate-400">
          LuxDrive Motors is a boutique automotive retailer specialising in flagship models from the world&apos;s most
          respected marques. Our mission is to pair discerning drivers with vehicles that reflect their ambitions.
        </p>
      </header>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            From private launch previews to track experiences, we reimagine what a showroom can be. Every LuxDrive
            client is paired with a dedicated specialist who handles specification, finance, insurance and delivery
            logistics end-to-end.
          </p>
          <p>
            Our showrooms incorporate studio-grade lighting, acoustic lounges and digital configurators that allow you
            to visualise your next car in granular detail — from stitching patterns to wheel design.
          </p>
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Why clients choose us</h2>
          <ul className="space-y-2 list-disc pl-4">
            <li>Curated inventory of new and manufacturer-approved vehicles only.</li>
            <li>Transparent pricing with tailored finance and lease solutions.</li>
            <li>Concierge delivery, including home handover and digital onboarding.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
