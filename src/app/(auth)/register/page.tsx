'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', password: '', province: '', studyLevel: '' })
  const [loading, setLoading] = useState(false)

  const provinces = ['Eastern Cape','Free State','Gauteng','KwaZulu-Natal','Limpopo','Mpumalanga','Northern Cape','North West','Western Cape']
  const levels = ['Grade 11','Grade 12','Matric passer','1st Year University','2nd Year+','TVET Student','Graduate']

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) { setStep(2); return }
    setLoading(true)
    setTimeout(() => setLoading(false), 1000)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: '1.5rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#00A86B,#00C97F)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16, color: 'white', fontFamily: 'var(--font-sora)' }}>EA</div>
            <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: 18, color: 'white' }}>EduAccess<span style={{ color: '#00C97F' }}>NPO</span></span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '1.75rem', fontWeight: 800, color: 'white', letterSpacing: '-0.5px', marginBottom: 8 }}>
            {step === 1 ? 'Create your free account' : 'Tell us about yourself'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Step {step} of 2 — {step === 1 ? 'Basic info' : 'Your education'}</p>
        </div>

        {/* Progress */}
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 100, height: 4, marginBottom: '2rem' }}>
          <div style={{ height: '100%', borderRadius: 100, background: 'var(--emerald)', width: step === 1 ? '50%' : '100%', transition: 'width 0.4s ease' }} />
        </div>

        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '2rem', backdropFilter: 'blur(10px)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {step === 1 ? (
              <>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Full name</label>
                  <input type="text" placeholder="Thabo Mokoena" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required
                    style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, color: 'white', fontSize: 14, outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Email address</label>
                  <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required
                    style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, color: 'white', fontSize: 14, outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Password</label>
                  <input type="password" placeholder="Min 8 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required
                    style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, color: 'white', fontSize: 14, outline: 'none' }} />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Province</label>
                  <select value={form.province} onChange={e => setForm({...form, province: e.target.value})} required
                    style={{ width: '100%', padding: '12px 14px', background: '#1a3050', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, color: 'white', fontSize: 14, outline: 'none' }}>
                    <option value="">Select your province...</option>
                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Current study level</label>
                  <select value={form.studyLevel} onChange={e => setForm({...form, studyLevel: e.target.value})} required
                    style={{ width: '100%', padding: '12px 14px', background: '#1a3050', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, color: 'white', fontSize: 14, outline: 'none' }}>
                    <option value="">Select level...</option>
                    {levels.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div style={{ background: 'rgba(0,168,107,0.1)', border: '1px solid rgba(0,168,107,0.2)', borderRadius: 10, padding: '12px 14px', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                  🎉 We&apos;ll match you with bursaries and courses based on your profile — completely free!
                </div>
              </>
            )}

            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: '13px', background: 'var(--emerald)', color: 'white', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 4 }}>
              {loading ? 'Creating account...' : step === 1 ? 'Continue →' : 'Create My Account 🚀'}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: 'var(--emerald-light)', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}
