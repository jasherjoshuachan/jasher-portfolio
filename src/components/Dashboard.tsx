import { Check, ChevronDown, ExternalLink, X } from "lucide-react";
import { facts, fit, path, person, proofs, publicWork, references } from "@/lib/data";

const columns = "lg:grid-cols-[1.15fr_1.15fr_1.1fr_20px]";

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`panel p-5 ${className}`}>
      <h2 className="font-heading text-base font-semibold text-text">{title}</h2>
      {children}
    </section>
  );
}

/** The column name: visible beside each value on phones, for screen readers only on wide screens. */
function Label({ children }: { children: React.ReactNode }) {
  return <span className="mr-1.5 text-text-muted lg:sr-only">{children}:</span>;
}

export default function Dashboard() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-4 px-4 py-6 sm:px-6 lg:justify-center lg:px-8">
      <section aria-label="Summary" className="grid gap-5 xl:grid-cols-[1fr_auto] xl:items-end xl:gap-10">
        <div>
          <p className="font-heading text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-balance text-text lg:text-[30px]">
            {person.headline}
          </p>
          <p className="mt-2 text-base text-text-muted">{person.summary}</p>
        </div>
        <dl className="grid grid-cols-3 gap-4 xl:gap-7">
          {facts.map((f) => (
            <div key={f.value} className="flex flex-col xl:max-w-[140px]">
              <dt className="order-2 mt-0.5 text-[13px] leading-snug text-text-muted">{f.label}</dt>
              <dd className="font-heading text-lg font-semibold leading-tight text-accent">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="proof" className="panel overflow-hidden">
        <div className={`grid items-baseline gap-x-6 px-5 pb-2.5 pt-4 ${columns}`}>
          <h2 id="proof" className="font-heading text-base font-semibold text-text">Problems I’ve solved</h2>
          <span aria-hidden className="text-[13px] text-text-muted max-lg:hidden">What I built</span>
          <span aria-hidden className="text-[13px] text-text-muted max-lg:hidden">What changed</span>
        </div>
        {proofs.map((p) => (
          <details key={p.problem} name="proof" className="group border-t border-border/70">
            <summary className={`relative grid cursor-pointer list-none gap-x-6 gap-y-1 py-3 pl-5 pr-12 text-sm leading-snug transition-colors hover:bg-bg/50 lg:items-center lg:pr-5 ${columns}`}>
              <span className="font-semibold text-text max-lg:text-[15px]">{p.problem}</span>
              <span className="text-text"><Label>Built</Label>{p.built}</span>
              <span className="text-text"><Label>Changed</Label>{p.result}</span>
              <ChevronDown aria-hidden className="size-5 text-accent transition-transform duration-300 group-open:rotate-180 max-lg:absolute max-lg:right-4 max-lg:top-3" />
            </summary>
            <div className={`grid gap-x-6 gap-y-3 bg-bg/40 px-5 py-4 text-sm leading-relaxed text-text ${columns}`}>
              <p><strong className="block font-semibold">How I did it</strong>{p.how}</p>
              <p><strong className="block font-semibold">How I checked it</strong>{p.checked}</p>
              <div>
                <p><strong className="block font-semibold">Tools</strong>{p.tools}</p>
                {p.link ? (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="link mt-1.5 flex w-fit items-center gap-1.5">
                    {p.link.label}
                    <ExternalLink aria-hidden className="size-3.5" />
                  </a>
                ) : (
                  <p className="mt-1.5 text-text-muted">Private work. I’ll walk you through it on a call.</p>
                )}
              </div>
            </div>
          </details>
        ))}
      </section>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.15fr_1.15fr_1.1fr]">
        <Panel title="Am I right for the role?">
          <ul className="mt-2.5 space-y-1.5 text-sm leading-snug text-text">
            {fit.good.map((g) => (
              <li key={g} className="flex gap-2">
                <Check aria-hidden className="mt-px size-4 shrink-0 text-accent" />
                {g}
              </li>
            ))}
          </ul>
          <h3 className="mt-3.5 text-sm font-semibold text-text">Look elsewhere for</h3>
          <ul className="mt-1.5 space-y-1.5 text-sm leading-snug text-text-muted">
            {fit.not.map((n) => (
              <li key={n} className="flex gap-2">
                <X aria-hidden className="mt-px size-4 shrink-0" />
                {n}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="How I got here">
          <ol className="mt-2.5 space-y-2.5 text-sm leading-snug">
            {path.map((s) => (
              <li key={s.period} className="grid grid-cols-[42px_1fr] gap-2">
                <span className="tabular-nums text-text-muted">{s.period}</span>
                <span className="text-text">
                  {s.role}
                  {s.place && <span className="text-text-muted">, {s.place}</span>}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[13px] text-text-muted">Start years. Full dates are in the resume.</p>
        </Panel>

        <Panel title="Who can vouch for me" className="md:max-lg:col-span-2">
          <ul className="mt-2.5 space-y-2 text-sm leading-snug">
            {references.map((r) => (
              <li key={r.name}>
                <span className="font-semibold text-text">{r.name}</span>
                <span className="block text-text-muted">{r.role}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[13px] text-text-muted">Contact details on request.</p>
          <h3 className="mt-3.5 text-sm font-semibold text-text">Try something I made</h3>
          <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            {publicWork.map((w) => (
              <li key={w.name}>
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="link">{w.name}</a>
                <span className="text-text-muted">, {w.what}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </main>
  );
}
