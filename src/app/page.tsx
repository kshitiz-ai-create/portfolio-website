import { profile } from "@/data/profile";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { BusinessImpact } from "@/components/sections/business-impact";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Process } from "@/components/sections/process";
import { Stack } from "@/components/sections/stack";
import { Contact } from "@/components/sections/contact";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${profile.name} — AI Automation Consultancy`,
  description:
    "AI automation systems that eliminate repetitive work and help companies scale faster.",
  email: profile.email,
  areaServed: "Worldwide",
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
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <BusinessImpact />
        <FeaturedProjects />
        <Process />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
