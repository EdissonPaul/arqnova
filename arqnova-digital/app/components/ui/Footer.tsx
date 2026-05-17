import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050F1C] dark:bg-[#050F1C] w-full px-12 py-16 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 tonal-shift mt-auto">
      <div className="text-lg font-bold text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-blue-500">terminal</span>
        ArqNova Digital
      </div>
      <p className="font-['Inter'] text-xs font-medium uppercase tracking-widest text-slate-500">
        © 2024 ArqNova Digital. Ingeniería Digital de Precisión.
      </p>
      <div className="flex gap-6 font-['Inter'] text-xs font-medium uppercase tracking-widest">
        <Link className="text-slate-500 hover:text-blue-400 transition-colors opacity-100 hover:opacity-80" href="#">Twitter</Link>
        <Link className="text-slate-500 hover:text-blue-400 transition-colors opacity-100 hover:opacity-80" href="#">LinkedIn</Link>
        <Link className="text-slate-500 hover:text-blue-400 transition-colors opacity-100 hover:opacity-80" href="#">GitHub</Link>
        <Link className="text-slate-500 hover:text-blue-400 transition-colors opacity-100 hover:opacity-80" href="#">Clutch</Link>
      </div>
    </footer>
  );
}
