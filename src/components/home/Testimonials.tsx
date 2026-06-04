const testimonials = [
  {
    stars: 5, quote: 'EduAccessNPO helped me find a Sasol bursary I never knew existed. I\'m now studying Chemical Engineering at Wits — fully funded. This platform changed everything for me.',
    name: 'Thabo Mokoena', role: 'Chemical Engineering student, Wits University', initials: 'TM',
    bg: 'linear-gradient(135deg,#FF8A00,#FFAB40)',
  },
  {
    stars: 5, quote: 'The AI career assistant told me about TVET courses I never considered. I enrolled at a college in Cape Town, got my N6, and now I\'m working as an electrician earning well.',
    name: 'Nokwanda Zulu', role: 'Electrical graduate, Cape Town TVET', initials: 'NZ',
    bg: 'linear-gradient(135deg,#00A86B,#00C97F)',
  },
  {
    stars: 5, quote: 'As a rural learner from Limpopo, I had no guidance. EduAccessNPO\'s online courses and mentorship connected me with a mentor in Joburg who helped me get into UCT.',
    name: 'Katlego Mathole', role: 'BSc student, University of Cape Town', initials: 'KM',
    bg: 'linear-gradient(135deg,#3B82F6,#60A5FA)',
  },
]

export default function Testimonials() {
  return (
    <section style={{ background: 'var(--gray-light)', padding: '5rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--emerald)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem' }}>
            <span style={{ width: 20, height: 2, background: 'var(--emerald)', borderRadius: 1, display: 'inline-block' }} />
            Success Stories
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy)', letterSpacing: '-1px', lineHeight: 1.15 }}>Youth Who Changed Their Trajectory</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ background: 'white', borderRadius: 20, padding: '2rem', border: '1px solid var(--gray-light)' }}>
              <div style={{ color: '#F59E0B', fontSize: 16, marginBottom: 8 }}>{'★'.repeat(t.stars)}</div>
              <div style={{ fontSize: 48, color: 'var(--gray-light)', fontFamily: 'Georgia, serif', lineHeight: 1, marginBottom: 8 }}>"</div>
              <p style={{ fontSize: 15, color: 'var(--navy)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{t.quote}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: 'white', fontFamily: 'var(--font-sora)', flexShrink: 0 }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
