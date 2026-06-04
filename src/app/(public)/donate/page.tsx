import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function DonatePage() {
  return (
    <>
      <Navbar />
      <section style={{ padding: '6rem 2rem', background: 'var(--navy)', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '3rem', fontWeight: 800, color: 'white', letterSpacing: '-1.5px', marginBottom: '1.5rem' }}>
            Invest in South Africa&apos;s <span style={{ color: 'var(--emerald-light)' }}>Future</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
            Your donation keeps EduAccessNPO free for every young South African. Every rand helps a learner find a bursary, complete a course, or access career guidance.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { amount: 'R50', impact: 'Gives 1 learner full platform access for a month' },
              { amount: 'R150', impact: 'Funds 3 learners\' AI career consultations' },
              { amount: 'R500', impact: 'Sponsors a learner\'s full bursary application journey' },
            ].map(d => (
              <button key={d.amount} style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: 16, padding: '1.5rem', cursor: 'pointer', transition: 'all 0.2s', color: 'white' }}>
                <div style={{ fontFamily: 'var(--font-sora)', fontSize: '2rem', fontWeight: 800, marginBottom: 8, color: 'var(--emerald-light)' }}>{d.amount}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{d.impact}</div>
              </button>
            ))}
          </div>
          <button style={{ padding: '16px 40px', background: 'var(--emerald)', color: 'white', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sora)' }}>
            Donate Now 💚
          </button>
        </div>
      </section>
      <Footer />
    </>
  )
}
