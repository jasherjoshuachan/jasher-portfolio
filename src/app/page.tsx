import Sidebar from "@/components/Sidebar";
import BentoGrid from "@/components/BentoGrid";
import MobileNav from "@/components/MobileNav";
import ScrollToTop from "@/components/ScrollToTop";
import SectionPill from "@/components/SectionPill";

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
      <div className="flex flex-col md:flex-row min-h-screen">
        <Sidebar />
        <BentoGrid />
      </div>
      <SectionPill />
      <MobileNav />
      <ScrollToTop />
    </>
  );
}
