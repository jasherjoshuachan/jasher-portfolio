import Image from "next/image";
import Doors from "@/components/Doors";
import { attacks } from "@/lib/bulig";
import type { Proof } from "@/lib/data";

function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="min-w-0 lg:col-span-3">
      <div className="overflow-hidden rounded-xl border border-border bg-bg/40">{children}</div>
      <figcaption className="mt-2 text-[13px] leading-snug text-text-muted">{caption}</figcaption>
    </figure>
  );
}

/** A line of the real report that is left out because it names something private. */
function Covered({ className }: { className: string }) {
  return <span aria-hidden className={`block h-2.5 rounded-full bg-border ${className}`} />;
}

/** The check's own words from its 7 Dec 2026 report. Quoted exactly: don't edit the text, only cover or drop lines. The highlight is ours. */
function Report() {
  return (
    <Figure caption="Excerpt from the check’s report on 7 December 2026, in its own words. Some parts are covered or left out.">
      <div className="space-y-3 p-4 text-sm leading-relaxed text-text sm:p-5">
        <div>
          <p className="font-semibold">Freshness check · Personal + THS jobs · Mon 7 Dec</p>
          <p className="text-text-muted">4 stale · 7 orphan</p>
        </div>
        <div className="space-y-2">
          <Covered className="w-3/5" />
          <Covered className="w-4/5" />
        </div>
        <div className="rounded-lg bg-surface p-3.5">
          <p className="flex items-center gap-2 font-semibold">Personal Gmail unread digest <Covered className="w-20" /></p>
          <p className="mt-0.5">Its guard checks that runs happen, not that a digest arrives; <mark className="rounded bg-accent/12 px-1 font-medium text-text">2 weeks of failures stayed green.</mark></p>
        </div>
        <div className="space-y-2">
          <Covered className="w-2/5" />
          <Covered className="w-3/4" />
        </div>
        <p className="text-[13px] text-text-muted">Held: nothing goes to the team and nothing live changes. Fixes go through a PR for your yes.</p>
      </div>
    </Figure>
  );
}

const payrollRun = [
  "HR starts the run in the app",
  "Gross pay, tax and net pay are worked out",
  "A payslip is made for each person",
  "The totals post to Xero",
  "Managers get a summary by email",
];

function Payroll() {
  return (
    <Figure caption="One payroll run, from the system’s documentation. The client’s own screens stay private.">
      <ol className="grid gap-x-3 gap-y-0 p-4 text-sm leading-snug text-text sm:p-5 lg:grid-cols-5">
        {payrollRun.map((s) => (
          <li key={s} className="flow">{s}</li>
        ))}
      </ol>
    </Figure>
  );
}

function Workflow() {
  return (
    <Figure caption="The workflow in n8n: one message in, then a reply, a record and an alert.">
      <Image src="/whatsapp-workflow.webp" width={1660} height={830} alt="n8n workflow: Message Received, Format Data and Acknowledge Meta, which branches to Auto-Reply, Log to Notion and Notify Jasher." className="h-auto w-full max-sm:hidden" />
      <Image src="/whatsapp-workflow-phone.webp" width={790} height={830} alt="The end of the n8n workflow: Acknowledge Meta branches to Auto-Reply, Log to Notion and Notify Jasher." className="h-auto w-full sm:hidden" />
    </Figure>
  );
}

function Attack() {
  return (
    <Figure caption="A recorded test run. The AI approved its own work, and the red thread still stopped at a person.">
      <div className="bg-surface p-4 sm:px-6"><Doors attack={attacks[0]} still /></div>
    </Figure>
  );
}

export default function Evidence({ kind }: { kind: NonNullable<Proof["evidence"]> }) {
  return { attack: <Attack />, report: <Report />, payroll: <Payroll />, workflow: <Workflow /> }[kind];
}
