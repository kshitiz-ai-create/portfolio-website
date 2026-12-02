import { profile } from "@/data/profile";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { BusinessImpact } from "@/components/sections/business-impact";
import { Projects } from "@/components/sections/projects";
import { Process } from "@/components/sections/process";
import { Stack } from "@/components/sections/stack";
import { Contact } from "@/components/sections/contact";
import { Marquee } from "@/components/sections/marquee";
import { Jobs } from "@/components/sections/jobs";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${profile.name} — AI Automation`,
  description:
    "AI automation systems for sales, legal, voice, CRM and content work that take repetitive tasks off a team.",
  email: profile.email,
  areaServed: "Worldwide",
  sameAs: [profile.linkedin.href],
  knowsAbout: [
    "AI automation",
    "Workflow automation",
    "n8n",
    "Make",
    "Vapi",
    "CRM automation",
    "Cold outreach automation",
  ],
  founder: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
        }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <BusinessImpact />
        <Jobs />
        <Projects />
        <Process />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
