import { Hero } from "@/components/hero"
import { ChallengesSection } from "@/components/challenges-section"
import { FeatureSection } from "@/components/feature-section"
import { ServicesSection } from "@/components/services-section"
import { ProjectsSection } from "@/components/projects-section"
import { StatsSection } from "@/components/stats-section"
import { TeamSection } from "@/components/team-section"
import { ClientsSection } from "@/components/clients-section"
import { ContactCTA } from "@/components/contact-cta"

export default function Home() {
  return (
    <>
      <Hero />
      <ChallengesSection />
      <FeatureSection />
      <ServicesSection />
      <ProjectsSection />
      <StatsSection />
      <TeamSection />
      <ClientsSection />
      <ContactCTA />
    </>
  )
}
