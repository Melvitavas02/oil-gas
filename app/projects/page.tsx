import { PageHeader } from "@/components/page-header"
import { ContactCTA } from "@/components/contact-cta"
import projectsData from "@/data/projects.json"
import Image from "next/image"
import Link from "next/link"

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Our Projects" description="Showcasing our expertise across the globe." />

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`} className="group block">
                <div className="relative aspect-[16/9] overflow-hidden mb-6 bg-secondary">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-primary mb-2">{project.category}</span>
                  <h3 className="text-2xl font-serif font-medium mb-3 group-hover:underline decoration-1 underline-offset-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
