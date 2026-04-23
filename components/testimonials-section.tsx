import { Section } from './section'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: "Accredian has transformed how we manage our enterprise infrastructure. The security features are unmatched.",
    author: "Sarah Chen",
    title: "CTO at TechCorp",
    rating: 5,
  },
  {
    quote: "The support team is exceptional. They helped us migrate seamlessly with zero downtime.",
    author: "Michael Rodriguez",
    title: "VP of Operations at FinanceHub",
    rating: 5,
  },
  {
    quote: "Best investment we've made for our company's security posture. Highly recommended.",
    author: "Emma Thompson",
    title: "Security Director at GlobalSys",
    rating: 5,
  },
  {
    quote: "The analytics dashboard gives us insights we never had before. Game-changing.",
    author: "David Park",
    title: "Data Lead at Analytics Inc",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <Section id="testimonials" className="bg-gradient-to-b from-transparent to-accent/5">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
          Loved by Enterprise Leaders
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          See what industry experts say about Accredian
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex flex-col rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
          >
            {/* Rating */}
            <div className="flex gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote */}
            <p className="mt-4 flex-1 text-sm text-foreground leading-relaxed">
              "{testimonial.quote}"
            </p>

            {/* Author */}
            <div className="mt-6 border-t border-border pt-4">
              <p className="font-medium text-foreground">{testimonial.author}</p>
              <p className="text-xs text-muted-foreground">{testimonial.title}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
