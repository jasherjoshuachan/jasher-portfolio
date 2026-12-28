import Dashboard from "@/components/Dashboard";
import Rail, { Actions, Toolbox } from "@/components/Rail";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jasher Joshua A. Chan",
  jobTitle: "Director of Artificial Intelligence",
  description:
    "Director of AI who builds AI agents and workflow automation for businesses, with human approval and checks built in. Background in bookkeeping and hotel operations. Certified QuickBooks ProAdvisor and Xero Advisor.",
  url: "https://jasherchan.truehubsolutions.com",
  image: "https://jasherchan.truehubsolutions.com/jasher-avatar.png",
  email: "jasherchan@truehubsolutions.com",
  sameAs: ["https://www.linkedin.com/in/jasherchan", "https://github.com/jasherjoshuachan"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of St. La Salle",
  },
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "QuickBooks ProAdvisor", credentialCategory: "Certification", recognizedBy: { "@type": "Organization", name: "Intuit" } },
    { "@type": "EducationalOccupationalCredential", name: "Xero Advisor Certified", credentialCategory: "Certification", recognizedBy: { "@type": "Organization", name: "Xero Limited" } },
  ],
  knowsAbout: [
    "AI Agent Architecture", "Multi-Agent Systems", "Workflow Automation", "n8n",
    "Claude AI", "OpenAI API", "Generative AI", "LLM Integration", "Prompt Engineering",
    "Business Process Automation", "API Integration", "Python", "FastAPI", "Next.js",
    "Bookkeeping", "Xero", "QuickBooks", "Financial Reporting", "Operations Management",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-dvh flex-col lg:flex-row">
        <Rail />
        <Dashboard />
        <footer className="on-ink space-y-5 bg-ink-bg px-5 pb-28 pt-6 lg:hidden">
          <Toolbox />
        </footer>
      </div>
      <nav aria-label="Contact" className="on-ink fixed inset-x-0 bottom-0 z-10 bg-ink-bg p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <Actions className="grid-cols-2" />
      </nav>
    </>
  );
}
