export default function TechStack() {
  return (
    <section className="py-16 bg-surface-container-low border-y border-outline-variant/10 relative">
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-surface-container-low to-transparent z-10"></div>
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-surface-container-low to-transparent z-10"></div>
      <div className="max-w-7xl mx-auto px-8 lg:px-24">
        <p className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase text-center mb-10">Sistemas e Infraestructura</p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">cloud</span>
            <span className="text-xl font-bold tracking-tight">Azure</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">account_tree</span>
            <span className="text-xl font-bold tracking-tight">n8n</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">monitoring</span>
            <span className="text-xl font-bold tracking-tight">Power BI</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">dataset</span>
            <span className="text-xl font-bold tracking-tight">Databricks</span>
          </div>
        </div>
      </div>
    </section>
  );
}
