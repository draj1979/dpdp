import { STAGES } from "@/lib/content";

export function Process({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="relative grid gap-8 lg:grid-cols-6 lg:gap-4">
      <div aria-hidden className={`absolute left-[19px] top-2 bottom-2 w-px lg:left-[8%] lg:right-[8%] lg:top-5 lg:bottom-auto lg:h-px lg:w-auto ${dark ? "bg-white/20" : "bg-line"}`} />
      {STAGES.map((s) => (
        <li key={s.n} className="relative flex gap-4 lg:block">
          <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-500 text-sm font-bold text-navy-950 ring-4 ring-white/0">{s.n}</span>
          <div className="lg:mt-4">
            <h3 className={`text-lg font-semibold ${dark ? "text-white" : "text-navy-900"}`}>{s.title}</h3>
            <p className={`mt-1.5 text-sm leading-6 ${dark ? "text-slate-300" : "text-slate-600"}`}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
