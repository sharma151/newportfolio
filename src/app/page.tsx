import { AboutIntro } from "@/components/sections/AboutIntro";
import { ContactForm } from "@/components/sections/ContactForm";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HeroSection } from "@/components/sections/HeroSection";
import { MediumArticles } from "@/components/sections/MediumArticles";
import { WorkExperienceSummary } from "@/components/sections/WorkExperienceSummary";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntro headingAs="h2" />
      <WorkExperienceSummary />
      <FeaturedProjects />
      <MediumArticles />
      <ContactForm />
    </>
  );
}
