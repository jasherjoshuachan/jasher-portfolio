import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import Evidence from "@/components/Evidence";
import { facts, fit, path, person, proofs, publicWork, references } from "@/lib/data";

const columns = "lg:grid-cols-[1.15fr_1.15fr_1.1fr_28px]";

/** Other sites open in a new tab and point out; our own pages open here and point on. */
const isOutside = (href: string) => href.startsWith("https://");
const newTab = (href: string) => (isOutside(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

function LinkArrow({ href, className }: { href: string; className: string }) {
  const Arrow = isOutside(href) ? ArrowUpRight : ArrowRight;
  return <Arrow aria-hidden className={className} />;
}

function Column({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`border-border max-md:not-first:border-t max-md:not-first:pt-6 ${className}`}>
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
    <main className="sheet mx-2 flex-1 px-5 py-7 sm:px-8 lg:my-3 lg:ml-0 lg:mr-3 lg:flex lg:flex-col lg:justify-center lg:px-10">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-7">
        <section aria-label="Summary" className="grid gap-6 xl:grid-cols-[1fr_auto] xl:items-end xl:gap-12">
          <div>
            <p className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-balance text-text lg:text-[32px]">
              {person.headline}
            </p>
            <p className="mt-2.5 text-base text-text-muted">{person.summary}</p>
          </div>
          <dl className="grid grid-cols-3 divide-x divide-border xl:grid-cols-[150px_172px_auto]">
            {facts.map((f) => (
              <div key={f.value} className="flex flex-col px-3 first:pl-0 last:pr-0 sm:px-5">
                <dt className="order-2 mt-1 text-[13px] leading-snug text-text-muted">{f.label}</dt>
                <dd className="font-heading text-lg font-semibold leading-tight tracking-[-0.01em] text-text sm:text-xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="proof">
          <div className={`grid items-baseline gap-x-6 pb-2.5 ${columns}`}>
            <h2 id="proof" className="font-heading text-base font-semibold text-text">Problems I’ve solved</h2>
            <span aria-hidden className="text-[13px] text-text-muted max-lg:hidden">What I built</span>
            <span aria-hidden className="text-[13px] text-text-muted max-lg:hidden">What changed</span>
          </div>
          <div className="border-b border-border">
            {proofs.map((p) => (
              <details key={p.problem} name="proof" className="group border-t border-border">
                <summary className={`row relative grid cursor-pointer list-none gap-x-6 gap-y-1 py-3 pr-10 text-sm leading-snug lg:items-center lg:py-2 lg:pr-0 ${columns}`}>
                  <span className="font-semibold text-text max-lg:text-[15px]">{p.problem}</span>
                  <span className="text-text-muted"><Label>Built</Label>{p.built}</span>
                  <span className="font-medium text-text"><Label>Changed</Label>{p.result}</span>
                  <span aria-hidden className="toggle max-lg:absolute max-lg:right-0 max-lg:top-2.5">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <div className={`grid gap-6 pb-6 pt-1 text-sm leading-relaxed text-text-muted ${columns}`}>
                  <div className={`grid content-start gap-3 ${p.evidence ? "" : "lg:contents"}`}>
                    <p><strong className="block font-semibold text-text">How I did it</strong>{p.how}</p>
                    <p><strong className="block font-semibold text-text">How I checked it</strong>{p.checked}</p>
                    <div>
                      <p><strong className="block font-semibold text-text">Tools</strong>{p.tools}</p>
                      {p.link ? (
                        <a href={p.link.href} {...newTab(p.link.href)} className="link mt-1.5 flex w-fit items-center gap-1">
                          {p.link.label}
                          <LinkArrow href={p.link.href} className="size-4" />
                        </a>
                      ) : (
                        <p className="mt-1.5">I’ll walk you through it on a call.</p>
                      )}
                    </div>
                  </div>
                  {p.evidence && <Evidence kind={p.evidence} />}
                </div>
              </details>
            ))}
          </div>
        </section>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-[1fr_1.25fr_0.95fr] xl:gap-0 xl:divide-x xl:divide-border">
          <Column title="Am I right for the role?" className="xl:pr-7">
            <ul className="mt-3 space-y-2 text-sm leading-snug text-pretty text-text">
              {fit.good.map((g) => (
                <li key={g} className="flex gap-2.5">
                  <Check aria-hidden className="mt-px size-4 shrink-0 text-accent" />
                  {g}
                </li>
              ))}
            </ul>
            <h3 className="mt-4 text-sm font-semibold text-text">Look elsewhere for</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-snug text-text-muted">
              {fit.not.map((n) => (
                <li key={n} className="flex gap-2.5">
                  <Minus aria-hidden className="mt-px size-4 shrink-0" />
                  {n}
                </li>
              ))}
            </ul>
          </Column>

          <Column title="How I got here" className="xl:px-7">
            <ol className="mt-3 text-sm leading-snug">
              {path.map((s) => (
                <li key={s.period} className="step">
                  <span className="tabular-nums text-text-muted">{s.period}</span>
                  <span className="font-medium text-text">
                    {s.role}
                    {s.place && <span className="block font-normal text-text-muted">{s.place}</span>}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-2.5 text-[13px] text-text-muted">Start years. Full dates are in the resume.</p>
          </Column>

          <Column title="Who can vouch for me" className="md:max-xl:col-span-2 md:max-xl:border-t md:max-xl:pt-6 xl:pl-7">
            <div className="mt-3 md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:gap-7">
              <div>
                <ul className="space-y-1.5 text-sm leading-snug">
                  {references.map((r) => (
                    <li key={r.name} className="flex items-center gap-3">
                      <span aria-hidden className="initials">{r.name.split(" ").map((w) => w[0]).join("")}</span>
                      <span>
                        <span className="block font-medium text-text">{r.name}</span>
                        <span className="text-text-muted">{r.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[13px] text-text-muted">Contact details on request.</p>
              </div>
              <div>
                <h3 className="mt-3 md:max-xl:mt-0 text-sm font-semibold text-text">Try something I made</h3>
                <ul className="mt-0.5 text-sm">
                  {publicWork.map((w) => (
                    <li key={w.name} className="relative flex min-h-7 items-center gap-1.5 max-lg:min-h-10">
                      <a href={w.href} {...newTab(w.href)} className="peer font-medium text-accent after:absolute after:inset-0 hover:text-accent-hover">{w.name}</a>
                      <span className="text-text-muted">{w.what}</span>
                      <LinkArrow href={w.href} className="ml-auto size-4 text-text-muted transition-colors peer-hover:text-accent" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Column>
        </div>
      </div>
    </main>
  );
}
