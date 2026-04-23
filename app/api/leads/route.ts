import { z } from 'zod'
import { NextRequest, NextResponse } from 'next/server'

const leadsSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1, "Name is required"),
})

type LeadsData = z.infer<typeof leadsSchema>

// Store leads in memory (in production, use a database)
const leads: LeadsData[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the incoming data
    const validatedData = leadsSchema.parse(body)

    // Store the lead
    leads.push(validatedData)

    // Log to console (in production, send to email service, database, etc.)
    console.log('[Leads API] New lead received:', {
      email: validatedData.email,
      name: validatedData.name || 'Anonymous',
      timestamp: new Date().toISOString(),
      totalLeads: leads.length,
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you ! We will contact you soon.',
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation error',
          errors: error.errors,
        },
        { status: 400 }
      )
    }

    console.error('[Leads API] Error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    )
  }
}

// Optional: GET endpoint to view leads (for testing/monitoring)
export async function GET() {
  return NextResponse.json({
    totalLeads: leads.length,
    leads: leads.map((lead) => ({
      email: lead.email,
      name: lead.name || 'Anonymous',
    })),
  })
}
