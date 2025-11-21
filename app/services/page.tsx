import { PageHeader } from "@/components/page-header"
import { ContactCTA } from "@/components/contact-cta"
import servicesData from "@/data/services.json"
import { ArrowRight, Droplet, HardHat, Zap, FlaskConical, Wrench, Leaf } from "lucide-react"
import Link from "next/link"

const iconMap: Record<string, any> = {
  Droplet,
  HardHat,
  Zap,
  FlaskConical,
  Wrench,
  Leaf,
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" description="Comprehensive solutions tailored to your industrial needs." />

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.icon] || Wrench
              return (
                <div
                  key={service.id}
                  className="group p-8 border border-border hover:border-primary/50 transition-colors bg-card flex flex-col"
                >
                  <div className="h-14 w-14 bg-primary/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-medium mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed flex-grow">{service.description}</p>
                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex items-center text-sm font-medium hover:underline mt-auto"
                  >
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
