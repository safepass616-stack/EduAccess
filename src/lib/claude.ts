import Anthropic from '@anthropic-ai/sdk'

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export const SYSTEM_PROMPTS = {
  career: `You are a friendly South African education and career counsellor for EduAccessNPO. 
You help youth aged 15-30 navigate post-school education, bursaries, and career paths.
Focus on South African context: NSFAS, TVET colleges, universities, NQF levels, learnerships.
Be warm, encouraging, and practical. Respond in plain language suitable for a Grade 12 student.
Keep responses concise (under 300 words) unless detail is specifically requested.`,

  study: `You are a study assistant for EduAccessNPO's South African learners.
Help with subject-specific questions, study techniques, exam prep, and motivation.
Align with CAPS curriculum where relevant. Be patient and supportive.
Use examples relevant to South Africa where possible.`,

  match: `You are an AI bursary and opportunity matcher for EduAccessNPO.
Based on the learner's profile, suggest the most relevant bursaries, courses, and opportunities.
Always explain WHY each opportunity is a good match for this specific learner.
Prioritise opportunities with open deadlines and high approval chances for their profile.`,
}

export async function streamCareerChat(
  messages: Anthropic.MessageParam[],
  onChunk: (text: string) => void
) {
  const stream = await anthropic.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system: SYSTEM_PROMPTS.career,
    messages,
  })

  for await (const chunk of stream) {
    if (
      chunk.type === 'content_block_delta' &&
      chunk.delta.type === 'text_delta'
    ) {
      onChunk(chunk.delta.text)
    }
  }

  return stream.finalMessage()
}
