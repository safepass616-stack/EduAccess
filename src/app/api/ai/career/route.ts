import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: `You are an AI career and education assistant for EduAccessNPO, South Africa's leading education access platform. 
You help South African youth with:
- Finding and applying for bursaries and scholarships (NSFAS, Sasol, Old Mutual, ABSA, etc.)
- Career guidance and path planning
- University and TVET college applications
- Study tips and resources
- Understanding the South African education system

Be warm, encouraging, practical, and specific to the South African context. Keep responses concise and actionable.`,
      messages: [{ role: 'user', content: message }],
    })

    const reply = response.content[0].type === 'text' ? response.content[0].text : ''
    return NextResponse.json({ reply })
  } catch (error) {
    console.error('AI route error:', error)
    return NextResponse.json({ error: 'Failed to get AI response' }, { status: 500 })
  }
}
