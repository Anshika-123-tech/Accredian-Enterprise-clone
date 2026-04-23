'use client'

import { Button } from '@/components/ui/button'
import { Section } from './section'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <Section className="relative overflow-hidden pt-20 md:pt-32">
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />

      <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* Left Content */}
        <div className="flex flex-col justify-center">
          <div className="animate-fade-in-up inline-flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1">
            <div className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-accent">New Release</span>
          </div>

          <h1 className="animate-fade-in-up mt-6 text-pretty text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl" style={{ animationDelay: '0.1s' }}>
            Enterprise Security,
            <span className="block bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              Simplified
            </span>
          </h1>

          <p className="animate-fade-in-up mt-6 text-lg text-muted-foreground md:text-xl" style={{ animationDelay: '0.2s' }}>
            Trusted by leading enterprises worldwide. Secure, scalable B2B solutions designed for organizations that demand excellence.
          </p>

          <div className="animate-fade-in-up mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: '0.3s' }}>
            <Button
              size="lg"
              className="bg-accent text-white hover:bg-accent/90"
              onClick={() => {
                const element = document.getElementById('cta')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              }}
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              Learn More
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="animate-fade-in-up mt-12 flex flex-col gap-6" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm font-medium text-muted-foreground">Trusted by industry leaders</p>
            <div className="flex flex-wrap gap-4">
              {['Fortune 500', 'ISO 27001', '99.9% Uptime'].map((badge) => (
                <div key={badge} className="rounded-lg bg-muted/50 px-4 py-2">
                  <span className="text-sm font-medium text-foreground">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Image */}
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
