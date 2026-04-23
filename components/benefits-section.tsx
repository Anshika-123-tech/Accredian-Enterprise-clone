import { Section } from './section'
import { Shield, Zap, Globe, Lock, BarChart3, Users } from 'lucide-react'

const benefits = [
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with all major standards.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance with sub-100ms response times.',
  },
  {
    icon: Globe,
    title: 'Global Scale',
    description: 'Deploy across 6 continents with automatic failover.',
  },
  {
    icon: Lock,
    title: 'Zero Trust Architecture',
    description: 'Advanced authentication and authorization controls.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time insights and comprehensive reporting.',
  },
  {
    icon: Users,
    title: 'Dedicated Support',
    description: 'Expert engineers ready to help 24/7/365.',
  },
]

export function BenefitsSection() {
  return (
    <Section id="benefits">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
          Why Choose Accredian?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Industry-leading features built for enterprise success
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon
          return (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent/10">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
