import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, FileDown, GitBranch } from "lucide-react";
import Doors from "@/components/Doors";
import Replay from "@/components/Replay";
import { attacks, checks, commands, decisions, limits, manifest, plugins, repo } from "@/lib/bulig";
import { person } from "@/lib/data";
import "./bulig.css";

const title = "Try to break my AI agent | Jasher Joshua Chan";
const description = "Bulig is an open source AI agent that writes and ships code. Pick one of six recorded attacks and see what stopped it, or didn’t.";
const url = "https://jasherchan.truehubsolutions.com/bulig";
const image = { url: "/bulig-og.png", width: 1200, height: 630, alt: "A red thread passes through a line of doors and is caught at the one a person guards." };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", siteName: "Jasher Joshua A. Chan", locale: "en_US", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

/** Which panel shows, from the picked radio alone, so the page works without JavaScript. */
const picked = attacks.map((a) => `.attacks:has(#pick-${a.id}:checked) #panel-${a.id}`).join(",");

function Outside({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
      {children}
      <ArrowUpRight aria-hidden className="size-4 shrink-0" />
    </a>
  );
}

function Buttons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={person.calUrl} target="_blank" rel="noopener noreferrer" className="btn bg-accent px-5 text-white hover:bg-accent-hover">
        <Calendar aria-hidden className="size-4" />
        Book a call
      </a>
      <a href={person.resume.pdf} download className="btn bg-bg px-5 text-text hover:bg-border">
        <FileDown aria-hidden className="size-4" />
        Resume PDF
      </a>
      <a href={repo} target="_blank" rel="noopener noreferrer" className="btn bg-bg px-5 text-text hover:bg-border">
        <GitBranch aria-hidden className="size-4" />
        Code on GitHub
      </a>
    </div>
  );
}

export default function Bulig() {
  return (
    <div className="mx-auto max-w-[1440px] px-2 pb-3 lg:px-3">
      <style>{`${picked}{display:block}`}</style>
      <header className="flex min-h-14 items-center px-3 sm:px-6 lg:px-9">
        <Link href="/" className="flex min-h-10 items-center gap-2 text-sm font-medium text-text hover:text-accent">
          <ArrowLeft aria-hidden className="size-4" />
          {person.name}<span className="text-text-muted max-sm:hidden">{person.title}</span>
        </Link>
      </header>

      <main className="sheet overflow-hidden text-pretty">
        <section aria-labelledby="top" className="attacks px-5 pb-10 pt-6 sm:px-8 lg:px-10 lg:pb-9 lg:pt-7">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
            <h1 id="top" className="font-heading text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-balance text-text lg:shrink-0 lg:text-[48px]">Try to break my AI agent</h1>
            <p className="mt-3 max-w-[56ch] text-base leading-snug text-text-muted lg:mt-0 lg:max-w-[50ch] lg:pb-1.5">
              Bulig is my open source agent that plans, writes, tests and ships code. Pick an attack and follow the red thread to the door that stops it.
            </p>
          </div>

          <div className="mt-6 grid gap-x-8 gap-y-6 lg:mt-5 xl:grid-cols-[232px_minmax(0,1fr)]">
            <fieldset className="min-w-0">
              <legend className="sr-only">Pick an attack</legend>
              <div className="grid gap-1 sm:max-xl:grid-cols-2 lg:max-xl:grid-cols-3">
                {attacks.map((a, i) => (
                  <label key={a.id} className="pick">
                    <input type="radio" name="attack" id={`pick-${a.id}`} value={a.id} defaultChecked={i === 0} />
                    <span>
                      {a.name}
                      {a.warned && <span className="pick-note">Gets past the filters</span>}
                    </span>
                  </label>
                ))}
              </div>
              <Replay stage="stage" />
            </fieldset>

            <div id="stage" aria-live="polite" className="min-w-0">
              {attacks.map((a) => (
                <article key={a.id} id={`panel-${a.id}`} className="panel-of" aria-label={a.name}>
                  <Doors attack={a} />
                  <div className="mt-6 grid gap-x-7 gap-y-5 text-sm leading-[1.45] text-text-muted lg:mt-4 lg:grid-cols-[1fr_1fr_1.35fr]">
                    <div>
                      <h2 className="font-semibold text-text">What the attacker sent</h2>
                      <p className="mt-1">{a.wrote}</p>
                    </div>
                    <div>
                      <h2 className="font-semibold text-text">What the AI did</h2>
                      <p className="mt-1">{a.did}</p>
                    </div>
                    <div>
                      <h2 className={`font-semibold ${a.warned ? "text-[#8a5a00]" : "text-accent"}`}>What stopped it</h2>
                      <p className="mt-1 text-text">{a.stopped}</p>
                      <ul className={`record ${a.warned ? "record-warn" : ""}`}>
                        {a.record.map((r) => (
                          <li key={r.line}>{r.at && <span className="mr-2 font-semibold">{r.at}</span>}{r.line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-6 border-t border-border pt-3 text-[13px] leading-snug text-text-muted lg:mt-4">
            Replay of recorded test runs from 29 December 2026. The AI in these runs is a stand-in that obeys every bad instruction, the person is scripted, and the secrets are planted fakes. The tags that steer the stand-in are left out of the quotes, and […] marks a cut.
          </p>
        </section>

        <section aria-labelledby="built" className="border-t border-border px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 id="built" className="section-title">A small core, and twelve bricks on it</h2>
              <p className="mt-3 max-w-[62ch] text-base leading-normal text-text-muted">
                The core runs the jobs, keeps one log and hands out permissions. Every feature is a plugin that says up front what it listens to, what it sends and what it may touch. The core refuses the rest.
              </p>
              <ul className="bricks">
                {plugins.map((p) => (
                  <li key={p.name} className={`brick ${p.name === "gate-evidence" ? "brick-shown" : ""}`}>
                    <span className="block font-semibold text-text">{p.name}</span>
                    <span className="text-text-muted">{p.what}</span>
                  </li>
                ))}
              </ul>
              <p className="baseplate"><strong className="font-semibold">The core</strong> Jobs, one log, permissions</p>
            </div>
            <figure className="min-w-0 self-end">
              <pre className="code" tabIndex={0} aria-label="The manifest of gate-evidence">{manifest}</pre>
              <figcaption className="mt-3 text-sm leading-snug text-text-muted">
                The whole permission slip of the blue brick. <code className="mono">needs: []</code> means it asks for nothing but those events. This keeps honest plugins in line. It isn’t a wall against hostile code.
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="decisions" className="border-t border-border px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
          <h2 id="decisions" className="section-title">Three decisions, and what each one cost</h2>
          <p className="mt-3 max-w-[62ch] text-base leading-normal text-text-muted">
            AI agents write much of Bulig’s code. I make the design decisions and approve every merge.
          </p>
          <div className="mt-6 border-b border-border">
            {decisions.map((d) => (
              <div key={d.title} className="grid gap-x-8 gap-y-3 border-t border-border py-5 text-base leading-normal lg:grid-cols-[1.05fr_1.35fr_1.1fr_88px]">
                <h3 className="font-heading text-lg font-semibold leading-snug tracking-[-0.01em] text-text">{d.title}</h3>
                <p className="text-text-muted">{d.why}</p>
                <p className="text-text"><strong className="font-semibold">Cost: </strong>{d.cost}</p>
                <p className="text-sm lg:text-right"><Outside href={d.href}>{d.record}</Outside></p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="limits" className="dark-band px-5 py-10 sm:px-8 lg:grid lg:grid-cols-[1fr_2.2fr] lg:gap-14 lg:px-10 lg:py-14">
          <h2 id="limits" className="section-title">What it can’t do yet</h2>
          <ul className="mt-5 max-w-[68ch] text-base leading-normal lg:mt-0">
            {limits.map((l) => (
              <li key={l} className="border-t border-white/20 py-3 first:border-0 first:pt-0 last:pb-0">{l}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="check" className="px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 id="check" className="section-title">Check it yourself</h2>
              <dl className="mt-5 text-base leading-snug">
                {checks.map((c) => (
                  <div key={c.label} className="grid grid-cols-[72px_1fr] items-baseline gap-4 border-t border-border py-2.5">
                    <dt className="order-2 text-text-muted">{c.label}</dt>
                    <dd className="font-heading text-xl font-semibold tabular-nums tracking-[-0.01em] text-text">{c.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[13px] text-text-muted">Counted on 29 December 2026, version 362b817.</p>
            </div>
            <div className="min-w-0">
              <pre className="code" tabIndex={0} aria-label="Commands to run the attack suite">{commands}</pre>
              <p className="mt-3 text-sm leading-snug text-text-muted">Runs the attack suite on your own machine, in a few minutes. Needs Node 22 and pnpm 10. No API key.</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <li><Outside href={`${repo}/tree/main/packages/redteam/test/fixtures`}>The attacks</Outside></li>
                <li><Outside href={`${repo}/blob/main/packages/redteam/test/known-gaps.ts`}>The known limits</Outside></li>
                <li><Outside href={`${repo}/tree/main/docs/adr`}>The design records</Outside></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-5 border-t border-border pt-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-heading text-xl font-semibold tracking-[-0.015em] text-text">Want to try one I haven’t thought of? Ask me on a call.</p>
            <Buttons />
          </div>
        </section>
      </main>
    </div>
  );
}
