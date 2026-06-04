'use client'

import { useState } from 'react'

type Message = { role: 'user' | 'assistant'; content: string }

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm your EduAccessNPO AI career assistant. I can help you find bursaries, plan your study path, and navigate career opportunities in South Africa. What would you like to know?" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/ai/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'Sorry, I could not get a response right now.' }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy)', letterSpacing: '-0.5px' }}>🤖 AI Career Assistant</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>Powered by Claude — ask anything about bursaries, careers, and study paths</p>
      </div>

      <div style={{ flex: 1, background: 'white', border: '1px solid var(--gray-light)', borderRadius: 20, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Messages */}
        <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              {msg.role === 'assistant' && (
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#00A86B,#00C97F)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, marginRight: 10, flexShrink: 0 }}>🤖</div>
              )}
              <div style={{
                maxWidth: '70%', padding: '12px 16px', borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: msg.role === 'user' ? 'var(--navy)' : 'var(--cream)',
                color: msg.role === 'user' ? 'white' : 'var(--navy)',
                fontSize: 14, lineHeight: 1.6,
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#00A86B,#00C97F)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🤖</div>
              <div style={{ padding: '12px 16px', borderRadius: '18px 18px 18px 4px', background: 'var(--cream)', fontSize: 14, color: 'var(--text-muted)' }}>Thinking...</div>
            </div>
          )}
        </div>

        {/* Input */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--gray-light)', display: 'flex', gap: 10 }}>
          <input
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about bursaries, careers, NSFAS, university applications..."
            style={{ flex: 1, padding: '12px 16px', borderRadius: 12, border: '1px solid var(--gray-light)', fontSize: 14, outline: 'none', fontFamily: 'var(--font-dm)' }}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()}
            style={{ padding: '12px 20px', background: 'var(--emerald)', color: 'white', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
            Send →
          </button>
        </div>
      </div>
    </div>
  )
}
