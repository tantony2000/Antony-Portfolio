import { Hero } from "@/components/Hero";
import { About, Experience, Education } from "@/components/Background";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { GitHub } from "@/components/GitHub";
import { Contact } from "@/components/Contact";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl.href,
    image: new URL("/images/antony.webp", siteUrl).href,
    jobTitle: ["Software Engineer", "AI Engineer"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Technological University Dublin" },
    sameAs: [profile.github, profile.linkedin],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <GitHub />
      <Education />
      <Contact />
    </>
  );
}
