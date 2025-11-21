import { PageHeader } from "@/components/page-header"
import blogData from "@/data/blog.json"
import Image from "next/image"
import Link from "next/link"
import { Calendar, User } from "lucide-react"

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Latest News" description="Insights and updates from the world of industry and energy." />

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogData.map((post) => (
              <article key={post.id} className="flex flex-col group">
                <Link
                  href={`/blog/${post.id}`}
                  className="block overflow-hidden mb-6 aspect-[4/3] relative bg-secondary"
                >
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">
                  <Link href={`/blog/${post.id}`}>{post.title}</Link>
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex text-sm font-medium text-primary hover:underline mt-auto"
                >
                  Read More
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
