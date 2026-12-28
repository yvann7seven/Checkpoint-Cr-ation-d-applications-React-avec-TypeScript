import Counter from "./Counter";
import Greeting from "./Greeting";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8fc] text-[#17213c]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-[#5d5fef] text-white shadow-[0_8px_24px_rgba(93,95,239,.28)]">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 13.5 12 5l8 8.5M7 11v8h10v-8" />
            </svg>
          </span>
          Flowly
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#fonctionnalites" className="transition hover:text-[#5d5fef]">Fonctionnalites</a>
          <a href="#demo" className="transition hover:text-[#5d5fef]">Demo</a>
          <a href="#tarifs" className="transition hover:text-[#5d5fef]">Tarifs</a>
        </div>

        <a href="#demo" className="rounded-full bg-[#17213c] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-300/40 transition hover:-translate-y-0.5">
          Essayer gratuitement
        </a>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-12 lg:grid-cols-[.95fr_1.05fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dfe1ff] bg-white px-3 py-1.5 text-xs font-semibold text-[#5d5fef] shadow-sm">
            <span className="size-2 rounded-full bg-[#7ac5a5]" />
            Nouvelle version disponible
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Organisez mieux.
            <span className="block text-[#5d5fef]">Progressez plus vite.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Centralisez vos projets, automatisez vos routines et gardez votre equipe alignée — tout cela dans une interface simple et agréable.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#demo" className="rounded-full bg-[#5d5fef] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(93,95,239,.28)] transition hover:-translate-y-0.5 hover:bg-[#5153df]">
              Commencer gratuitement
            </a>
            <a href="#fonctionnalites" className="flex items-center gap-2 px-3 py-3 text-sm font-semibold text-slate-700">
              Voir les fonctionnalités
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {["#f5b08c", "#9fb9ef", "#d0b2ed", "#89c7b4"].map((color) => (
                <span key={color} className="size-9 rounded-full border-2 border-[#f7f8fc]" style={{ backgroundColor: color }} />
              ))}
            </div>
            <p><strong className="text-slate-800">2 000+</strong> équipes actives</p>
          </div>
        </div>

        <div id="demo" className="relative">
          <div className="absolute -left-10 top-10 size-40 rounded-full bg-[#bdebd5]/50 blur-3xl" />
          <div className="absolute -right-10 bottom-0 size-52 rounded-full bg-[#bfc1ff]/50 blur-3xl" />

          <div className="relative rotate-[1deg] rounded-[28px] border border-white/80 bg-white p-3 shadow-[0_30px_80px_rgba(67,76,118,.18)]">
            <div className="overflow-hidden rounded-[20px] border border-slate-100 bg-[#fafbff]">
              <div className="flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#ffb4a8]" />
                  <span className="size-2.5 rounded-full bg-[#ffd47d]" />
                  <span className="size-2.5 rounded-full bg-[#82cfad]" />
                </div>
                <Greeting name="Amine" />
              </div>

              <div className="grid min-h-[390px] grid-cols-[68px_1fr]">
                <aside className="border-r border-slate-100 bg-white p-3">
                  {[true, false, false, false].map((active, index) => (
                    <div key={index} className={`mb-3 grid size-11 place-items-center rounded-xl ${active ? "bg-[#5d5fef] text-white" : "bg-slate-50 text-slate-400"}`}>
                      <span className="size-4 rounded-[4px] border-2 border-current" />
                    </div>
                  ))}
                </aside>

                <div className="p-5 sm:p-7">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Aujourd'hui</p>
                      <h2 className="mt-1 text-xl font-bold">Tableau de bord</h2>
                    </div>
                    <Counter />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      ["Taches", "12", "#f0efff"],
                      ["Terminees", "8", "#edf8f3"],
                      ["Progression", "68%", "#fff5df"],
                    ].map(([label, value, color]) => (
                      <div key={label} className="rounded-2xl p-4" style={{ backgroundColor: color }}>
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className="mt-2 text-xl font-bold">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold">Projet en cours</p>
                      <span className="text-xs font-semibold text-[#5d5fef]">Voir tout</span>
                    </div>
                    {["Refonte du site", "Campagne lancement", "Recherche utilisateur"].map((task, index) => (
                      <div key={task} className="mt-4 flex items-center gap-3">
                        <span className={`size-5 rounded-md border-2 ${index === 0 ? "border-[#5d5fef] bg-[#5d5fef]" : "border-slate-200"}`} />
                        <span className="text-sm text-slate-600">{task}</span>
                        <span className="ml-auto h-1.5 w-16 rounded-full bg-slate-100">
                          <span className="block h-full rounded-full bg-[#7ac5a5]" style={{ width: `${78 - index * 18}%` }} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fonctionnalites" className="border-t border-slate-100 bg-white px-6 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[
            ["+32%", "gain de temps"],
            ["4.9/5", "satisfaction"],
            ["42", "integrations"],
            ["24/7", "assistance"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="text-2xl font-bold text-[#5d5fef]">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
