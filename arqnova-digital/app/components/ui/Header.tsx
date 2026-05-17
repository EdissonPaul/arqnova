import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-[#091421]/60 dark:bg-[#091421]/60 backdrop-blur-xl docked full-width top-0 z-50 no-border shadow-2xl shadow-blue-900/20 fixed w-full flex justify-between items-center px-8 py-4 max-w-none transition-transform">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">terminal</span>
        <span className="text-xl font-bold tracking-tighter text-white uppercase font-['Inter']">ArqNova Digital</span>
      </div>
      <nav className="hidden md:flex gap-8 items-center font-['Inter'] font-semibold tracking-tight">
        <Link className="text-blue-400 border-b-2 border-blue-500 pb-1 hover:bg-white/5 transition-all duration-300" href="/">Inicio</Link>
        <Link className="text-slate-400 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300" href="#">Servicios</Link>
        <Link className="text-slate-400 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300" href="#">Soluciones</Link>
        <Link className="text-slate-400 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300" href="/tecnologias">Tecnologías</Link>
      </nav>
      <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-md px-6 py-2 font-medium text-sm hover:brightness-110 active:scale-95 transition-all">Contacto</button>
    </header>
  );
}
