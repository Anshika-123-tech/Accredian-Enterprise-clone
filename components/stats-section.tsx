import { Section } from './section'

const stats = [
  { value: '10K+', label: 'Active Companies' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '250M+', label: 'Transactions Monthly' },
  { value: '24/7', label: 'Expert Support' },
]

export function StatsSection() {
  return (
    <Section id="features" className="bg-gradient-to-b from-primary/5 to-transparent">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={index} className="rounded-xl border border-border bg-card p-8 text-center transition-all hover:border-accent/50 hover:shadow-lg">
            <div className="text-4xl font-bold text-accent md:text-5xl">
              {stat.value}
            </div>
            <p className="mt-2 text-sm font-medium text-muted-foreground md:text-base">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
