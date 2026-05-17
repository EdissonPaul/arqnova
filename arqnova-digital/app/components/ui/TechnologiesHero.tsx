export default function TechnologiesHero() {
  return (
    <section className="relative flex flex-col md:flex-row items-start justify-between gap-12 bg-surface-container-low p-8 md:p-12 rounded-xl overflow-hidden">
      <div className="absolute -top-40 -right-40 text-[20rem] font-black text-surface-tint opacity-5 pointer-events-none select-none font-display leading-none">
        STACK
      </div>
      <div className="flex-1 flex flex-col gap-6 relative z-10 max-w-2xl">
        <h1 className="text-[3.5rem] font-bold tracking-[-0.02em] text-on-surface font-display leading-tight">
          Arquitectura Técnica <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-[#b4c5ff] to-[#2563eb]">Stack</span>
        </h1>
        <p className="text-[1.75rem] font-semibold tracking-[-0.01em] text-on-surface-variant font-headline">
          Elegimos la tecnología adecuada según la necesidad del negocio
        </p>
        <p className="text-[0.875rem] text-on-surface-variant max-w-lg mt-4 leading-relaxed font-body">
          Diseñamos sistemas escalables y resilientes utilizando las mejores tecnologías empresariales. Nuestro enfoque garantiza un rendimiento óptimo y precisión arquitectónica para entornos de datos complejos.
        </p>
      </div>
      <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0 z-10 self-center md:self-end">
        <img
          alt="Canvas Image"
          className="w-full h-full object-cover rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] ring-1 ring-outline-variant/15 opacity-90"
          src="https://lh3.googleusercontent.com/aida/ADBb0uh_IxrvIcTFIeFN_kMEU8qe2yOXVmssDl_H3WB1N7w4UoJIBUs3vOaOfTFBWd7fAOEwTQY7I6LzKMRfKxdFm780fUKSRLhOMBKqnaF_12PAVdBckmEGPqmWKcRNB6wiwLB71qConVMcXU03MsPzeQxA2SCnQ_YU8_jpqonikv3Ue8Sg1_NWUtbGC_w4DSEvf7bMIZsLG-jgqOIBkFfiJbknKKLE9VP7fHY-hx_tG15yX05gdb2utSvHgsY"
        />
      </div>
    </section>
  );
}
