import Link from "next/link"
import { Button } from "@/components/ui/button"

export function ContactCTA() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Let's talk about your project</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          Ready to take your industrial operations to the next level? Contact our team of experts today.
        </p>
        <Link href="/contact">
          <Button size="lg" className="rounded-full px-8">
            Contact Us
          </Button>
        </Link>
      </div>
    </section>
  )
}
