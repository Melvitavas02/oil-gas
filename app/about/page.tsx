import { PageHeader } from "@/components/page-header"
import { TeamSection } from "@/components/team-section"
import { ClientsSection } from "@/components/clients-section"
import { StatsSection } from "@/components/stats-section"
import Image from "next/image"

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description="We are a global leader in industrial engineering and energy solutions."
      />

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">
                Pioneering the future of industry since 1995.
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Avencio was founded with a singular vision: to provide world-class engineering and construction
                  services to the energy and industrial sectors. Over the past three decades, we have grown from a small
                  consultancy to a global powerhouse.
                </p>
                <p>
                  Our commitment to innovation, safety, and sustainability drives everything we do. We believe that
                  responsible industrial development is key to a prosperous future for all.
                </p>
                <p>
                  With a team of over 1,200 dedicated professionals, we tackle the most complex challenges in the
                  industry, delivering projects on time and within budget, without compromising on quality or safety.
                </p>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden">
              <Image src="/placeholder.svg?key=uzkqm" alt="About Avencio" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <StatsSection />
      <TeamSection />
      <ClientsSection />
    </>
  )
}
