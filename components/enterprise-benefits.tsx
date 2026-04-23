import { Section } from './section'
import { Check } from 'lucide-react'

const benefits = [
  'Single sign-on integration',
  'Custom security policies',
  'Dedicated account manager',
  'Priority technical support',
]

export function EnterpriseBenefits() {
  return (
    <Section id="enterprise" className="bg-gradient-to-b from-primary/5 to-transparent">
      <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* Left Content */}
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1">
            <div className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-accent">Enterprise Grade</span>
          </div>

          <h2 className="mt-6 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Built for Your Scale
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Enterprise-grade features designed to grow with your organization.
          </p>

          <ul className="mt-8 space-y-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <span className="font-medium text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 text-sm text-muted-foreground">
            <p>Starting at $5,000/month. Custom pricing available for large deployments.</p>
          </div>
        </div>

        {/* Right Image Placeholder */}
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:p-12">
            <div className="space-y-4">
              <div className="h-48 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-24 rounded-lg bg-primary/20" />
                <div className="h-24 rounded-lg bg-accent/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
