import { Section } from './section'

const partners = [
  { name: 'TechCorp', initials: 'TC' },
  { name: 'FinanceHub', initials: 'FH' },
  { name: 'GlobalSys', initials: 'GS' },
  { name: 'CloudMax', initials: 'CM' },
  { name: 'DataFlow', initials: 'DF' },
  { name: 'SecureNet', initials: 'SN' },
]

export function PartnersSection() {
  return (
    <Section id="partners">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
          Trusted by Leading Enterprises
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Join thousands of companies using Accredian
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="flex items-center justify-center rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-center font-bold text-primary md:h-20 md:w-20">
              {partner.initials}
            </div>
            <div className="ml-6">
              <p className="font-semibold text-foreground">{partner.name}</p>
              <p className="text-sm text-muted-foreground">Enterprise Partner</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
