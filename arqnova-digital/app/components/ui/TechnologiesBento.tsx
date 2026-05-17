import React from "react";

// MOCK DATA
const mockTechnologies = {
  datos: ["Databricks", "PostgreSQL", "SQL Server", "Oracle", "Power BI"],
  automatizacion: [
    { name: "n8n", isHighlighted: true },
    { name: "APIs" },
    { name: "Webhooks" }
  ],
  desarrollo: ["Aplicaciones Web", "Microservicios", "Integraciones Backend"],
  nube: [{ name: "Azure", icon: "cloud_done" }]
};

export default function TechnologiesBento() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Data Card */}
      <article className="col-span-1 md:col-span-2 lg:col-span-2 bg-surface-container-high rounded-xl p-8 hover:bg-surface-bright transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 blur-3xl rounded-full group-hover:bg-primary-container/20 transition-colors"></div>
        <div className="flex items-center gap-4 mb-8 relative z-10">
          <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/15">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>database</span>
          </div>
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.01em] text-on-surface font-headline">Datos</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 relative z-10">
          {mockTechnologies.datos.map((tech) => (
            <div key={tech} className="bg-surface-container-highest p-4 rounded-lg border border-outline-variant/15 hover:border-primary/50 transition-colors">
              <span className="text-[1rem] font-medium text-on-surface font-title">{tech}</span>
            </div>
          ))}
        </div>
      </article>

      {/* Automation Card */}
      <article className="col-span-1 bg-surface-container-high rounded-xl p-8 hover:bg-surface-bright transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-3xl rounded-full group-hover:bg-secondary/20 transition-colors"></div>
        <div className="flex flex-col gap-4 relative z-10 h-full">
          <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/15">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>sync</span>
          </div>
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.01em] text-on-surface font-headline mb-4">Automatización</h2>
          <div className="flex flex-col gap-3 mt-auto">
            {mockTechnologies.automatizacion.map((tech) => (
              <div key={tech.name} className="bg-surface-container-highest p-4 rounded-lg border border-outline-variant/15 hover:border-secondary/50 transition-colors flex justify-between items-center">
                <span className="text-[1rem] font-medium text-on-surface font-title">{tech.name}</span>
                {tech.isHighlighted && <div className="w-2 h-2 rounded-full bg-tertiary"></div>}
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Cloud Card */}
      <article className="col-span-1 bg-surface-container-high rounded-xl p-8 hover:bg-surface-bright transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full group-hover:bg-primary/20 transition-colors"></div>
        <div className="flex flex-col gap-4 relative z-10 h-full">
          <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/15">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>cloud</span>
          </div>
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.01em] text-on-surface font-headline mb-4">Nube</h2>
          <div className="mt-auto">
            {mockTechnologies.nube.map((tech) => (
              <div key={tech.name} className="bg-surface-container-highest p-6 rounded-lg border border-outline-variant/15 hover:border-primary/50 transition-colors flex items-center gap-4">
                <span className="material-symbols-outlined text-[2rem] text-primary">{tech.icon}</span>
                <span className="text-[1rem] font-medium text-on-surface font-title">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Development Card */}
      <article className="col-span-1 md:col-span-2 bg-surface-container-high rounded-xl p-8 hover:bg-surface-bright transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary-container/10 blur-3xl rounded-full group-hover:bg-primary-container/20 transition-colors"></div>
        <div className="flex flex-col sm:flex-row gap-8 relative z-10">
          <div className="flex flex-col gap-4 sm:w-1/3">
            <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/15">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>code</span>
            </div>
            <h2 className="text-[1.75rem] font-semibold tracking-[-0.01em] text-on-surface font-headline leading-tight">Desarrollo</h2>
          </div>
          <div className="flex flex-col gap-4 sm:w-2/3 justify-center">
            {mockTechnologies.desarrollo.map((tech) => (
              <div key={tech} className="bg-surface-container-highest p-5 rounded-lg border border-outline-variant/15 hover:border-primary/50 transition-colors flex items-center justify-between">
                <span className="text-[1rem] font-medium text-on-surface font-title">{tech}</span>
                <span className="material-symbols-outlined text-on-surface-variant text-sm">arrow_forward</span>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
