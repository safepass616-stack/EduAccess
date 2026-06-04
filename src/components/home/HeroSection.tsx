'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      background: 'var(--navy)',
      minHeight: '92vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      padding: '4rem 2rem',
    }}>
      {/* BG effects */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(0,168,107,0.18) 0%, transparent 70%)',
          top: -100, right: -100, borderRadius: '50%',
          animation: 'float1 8s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(255,138,0,0.12) 0%, transparent 70%)',
          bottom: -50, left: 200, borderRadius: '50%',
          animation: 'float2 10s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px', opacity: 0.5,
        }} />
      </div>

      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '4rem', alignItems: 'center', width: '100%',
      }}>
        {/* Left */}
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,168,107,0.15)', border: '1px solid rgba(0,168,107,0.3)',
            color: 'var(--emerald-light)', padding: '6px 14px', borderRadius: 100,
            fontSize: 13, fontWeight: 500, marginBottom: '1.5rem',
          }}>
            <span style={{ width: 6, height: 6, background: 'var(--emerald-light)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }} />
            South Africa&apos;s #1 Education Access Platform
          </div>

          <h1 style={{ fontSize: '3.4rem', fontWeight: 800, color: 'white', lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: '1.25rem' }}>
            Unlock Your{' '}
            <span style={{ color: 'var(--emerald-light)' }}>Education</span>{' '}
            &amp; Build Your{' '}
            <span style={{ color: 'var(--orange-light)' }}>Future</span>
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, maxWidth: 480, marginBottom: '2rem' }}>
            Access 500+ bursaries, learn in-demand skills, and get AI-powered career guidance — completely free for South African youth.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/register" style={{
              background: 'var(--emerald)', color: 'white', border: 'none',
              padding: '14px 28px', borderRadius: 12, fontSize: 15, fontWeight: 600,
              cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              🚀 Get Started Free
            </Link>
            <Link href="/funding" style={{
              background: 'rgba(255,255,255,0.08)', color: 'white',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '14px 28px', borderRadius: 12, fontSize: 15, fontWeight: 500,
              cursor: 'pointer', textDecoration: 'none',
            }}>
              Browse Bursaries
            </Link>
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex' }}>
              {[
                { bg: 'linear-gradient(135deg,#FF8A00,#FFAB40)', label: 'TM' },
                { bg: 'linear-gradient(135deg,#00A86B,#00C97F)', label: 'NZ' },
                { bg: 'linear-gradient(135deg,#3B82F6,#60A5FA)', label: 'KM' },
                { bg: 'linear-gradient(135deg,#A855F7,#C084FC)', label: 'SR' },
              ].map((av, i) => (
                <div key={i} style={{
                  width: 34, height: 34, borderRadius: '50%', border: '2px solid var(--navy)',
                  marginRight: -8, fontSize: 11, fontWeight: 600, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: av.bg, color: 'white',
                  fontFamily: 'var(--font-sora)',
                }}>{av.label}</div>
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>
              Join <strong style={{ color: 'white' }}>12,400+</strong> youth already on the platform
            </div>
          </div>
        </div>

        {/* Right: cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            {
              icon: '🎓', iconBg: 'rgba(0,168,107,0.2)', iconColor: 'var(--emerald-light)',
              title: 'Sasol Engineering Bursary', sub: 'R180,000/year · Deadline: 31 Aug 2026',
              bar: { width: '72%', bg: 'linear-gradient(90deg,var(--emerald),var(--emerald-light))' },
              barLabel: '72% match with your profile',
            },
            {
              icon: '💻', iconBg: 'rgba(255,138,0,0.2)', iconColor: 'var(--orange-light)',
              title: 'Web Development Bootcamp', sub: '12 lessons · Certificate on completion',
              bar: { width: '45%', bg: 'linear-gradient(90deg,var(--orange),var(--orange-light))' },
              barLabel: '45% complete',
            },
          ].map((card, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16, padding: 20, backdropFilter: 'blur(10px)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 18, background: card.iconBg, color: card.iconColor,
                }}>{card.icon}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, color: 'white', fontSize: 15, letterSpacing: '-0.3px' }}>{card.title}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{card.sub}</div>
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 100, height: 6 }}>
                <div style={{ height: '100%', borderRadius: 100, background: card.bar.bg, width: card.bar.width }} />
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>{card.barLabel}</div>
            </div>
          ))}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { num: '500+', label: 'Bursaries Listed' },
              { num: 'R2.4B', label: 'Funding Available' },
              { num: '120+', label: 'Free Courses' },
              { num: '98%', label: 'Satisfaction Rate' },
            ].map((s, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12, padding: 14, textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: 22, color: 'white', letterSpacing: '-1px' }}>{s.num}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
