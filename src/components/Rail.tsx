import Image from "next/image";
import { Calendar, ExternalLink, FileDown, FileText, GitBranch, Mail } from "lucide-react";
import { credentials, person, tools } from "@/lib/data";

const links = [
  { label: person.email, href: `mailto:${person.email}`, icon: Mail },
  { label: "Resume in Word", href: person.resume.word, icon: FileText, download: true },
  { label: "LinkedIn", href: person.linkedin, icon: ExternalLink },
  { label: "GitHub", href: person.github, icon: GitBranch },
];

export function Actions({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-2 ${className}`}>
      <a href={person.calUrl} target="_blank" rel="noopener noreferrer" className="btn bg-accent text-white hover:bg-accent-hover">
        <Calendar aria-hidden className="size-4" />
        Book a call
      </a>
      <a href={person.resume.pdf} download className="btn bg-surface text-text hover:bg-white/60">
        <FileDown aria-hidden className="size-4" />
        Resume PDF
      </a>
    </div>
  );
}

export function Toolbox() {
  return (
    <>
      <div>
        <h2 className="text-[13px] font-semibold text-text">Works with</h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {tools.map((t) => (
            <li key={t} className="rounded-full bg-surface px-2.5 py-1 text-[13px] leading-tight text-text">{t}</li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-[13px] font-semibold text-text">Qualified</h2>
        <ul className="mt-1 text-[13px] leading-relaxed text-text-muted">
          {credentials.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function Rail() {
  return (
    <header className="px-5 py-6 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[288px] lg:shrink-0 lg:flex-col lg:gap-5 lg:overflow-y-auto lg:px-6 lg:py-7">
      <div className="flex items-center gap-4 lg:block">
        <Image src="/jasher-avatar-288.jpg" alt="Jasher Chan" width={84} height={84} priority className="size-16 rounded-2xl object-cover object-top lg:size-[84px]" />
        <div className="lg:mt-4">
          <h1 className="font-heading text-xl font-semibold leading-tight tracking-[-0.015em] text-text">{person.name}</h1>
          <p className="mt-1 text-sm text-text-muted">{person.title}, working remotely</p>
        </div>
      </div>

      <Actions className="max-lg:hidden" />

      <ul className="mt-4 flex flex-wrap gap-x-5 lg:mt-0 lg:block">
        {links.map(({ label, href, icon: Icon, download }) => (
          <li key={label} className="first:w-full">
            <a
              href={href}
              download={download}
              {...(href.startsWith("https://") && { target: "_blank", rel: "noopener noreferrer" })}
              className="flex min-h-9 items-center gap-2.5 text-[13px] text-text-muted transition-colors hover:text-text lg:min-h-8"
            >
              <Icon aria-hidden className="size-4 shrink-0" />
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="space-y-5 max-lg:hidden lg:mt-auto">
        <Toolbox />
      </div>
    </header>
  );
}
