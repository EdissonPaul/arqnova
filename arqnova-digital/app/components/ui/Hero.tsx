import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center pt-20 pb-32 px-8 lg:px-24 kinetic-bg overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-primary-container/10 to-transparent rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"></div>
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8 z-10">
          <div className="inline-flex items-center gap-2 bg-surface-container-highest rounded-full px-4 py-1.5 w-max border border-outline-variant/15">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span className="text-xs font-semibold tracking-widest text-on-surface uppercase">Ingeniería de Precisión</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[1.1]">
            Arquitectando el <br />
            <span className="gradient-text">Futuro Kinético</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-xl font-body">
            No construimos sitios web; forjamos monolitos digitales de alto rendimiento. Infraestructura de nube avanzada, tuberías de datos implacables y aplicaciones inmutables diseñadas para una escala absoluta.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-md px-8 py-4 font-semibold text-sm hover:brightness-110 active:scale-95 transition-all shadow-[0_10px_30px_rgba(37,99,235,0.2)]">
              Iniciar Consulta
            </button>
            <button className="bg-surface-container-highest text-on-surface rounded-md px-8 py-4 font-semibold text-sm hover:bg-surface-bright transition-all border border-outline-variant/15">
              Explorar Capacidades
            </button>
          </div>
        </div>
        <div className="relative z-10 flex justify-center lg:justify-end opacity-90 hover:opacity-100 transition-opacity duration-700">
          {/* Usamos img temporalmente en lugar de next/image ya que el src es externo y no está configurado next.config */}
          <img
            alt="Logo ArqNova Digital"
            className="w-full max-w-[500px] h-auto object-cover rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] mix-blend-screen"
            src="https://lh3.googleusercontent.com/aida/ADBb0uh_IxrvIcTFIeFN_kMEU8qe2yOXVmssDl_H3WB1N7w4UoJIBUs3vOaOfTFBWd7fAOEwTQY7I6LzKMRfKxdFm780fUKSRLhOMBKqnaF_12PAVdBckmEGPqmWKcRNB6wiwLB71qConVMcXU03MsPzeQxA2SCnQ_YU8_jpqonikv3Ue8Sg1_NWUtbGC_w4DSEvf7bMIZsLG-jgqOIBkFfiJbknKKLE9VP7fHY-hx_tG15yX05gdb2utSvHgsY"
          />
          {/* Decorative technical elements */}
          <div className="absolute -right-4 top-1/4 w-12 h-px bg-primary/30"></div>
          <div className="absolute -left-4 bottom-1/4 w-px h-12 bg-primary/30"></div>
        </div>
      </div>
    </section>
  );
}
