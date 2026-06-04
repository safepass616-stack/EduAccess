import Link from 'next/link'

const bursaries = [
  {
    id: 1, colorClass: 'green', badge: '🎓 Engineering', badgeClass: 'green',
    title: 'Sasol Bursary Programme', provider: 'Sasol South Africa',
    amount: 'R180,000/year', field: 'Engineering & Chemistry', deadline: '31 Aug 2026', status: 'Open',
  },
  {
    id: 2, colorClass: 'orange', badge: '💼 Business', badgeClass: 'orange',
    title: 'Old Mutual Education Fund', provider: 'Old Mutual Foundation',
    amount: 'R120,000/year', field: 'Commerce & Finance', deadline: '30 Sep 2026', status: 'Open',
  },
  {
    id: 3, colorClass: 'blue', badge: '💻 Technology', badgeClass: 'blue',
    title: 'ABSA Tech Bursary', provider: 'ABSA Group',
    amount: 'R150,000/year', field: 'IT, Computer Science', deadline: '15 Jul 2026', status: 'Closing Soon',
  },
]

const colorMap: Record<string, { bar: string; badge: string; badgeText: string }> = {
  green: { bar: 'var(--emerald)', badge: '#E8F9F3', badgeText: '#00735A' },
  orange: { bar: 'var(--orange)', badge: '#FFF3E0', badgeText: '#CC5F00' },
  blue: { bar: '#3B82F6', badge: '#EEF2FF', badgeText: '#3730A3' },
}

export default function FeaturedBursaries() {
  return (
    <section style={{ background: 'var(--cream)', padding: '5rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--emerald)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem' }}>
            <span style={{ width: 20, height: 2, background: 'var(--emerald)', borderRadius: 1, display: 'inline-block' }} />
            Funding Hub
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy)', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: '1rem' }}>Featured Bursaries &amp; Scholarships</h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 560 }}>
            Browse hundreds of bursaries matched to your profile, field of study, and institution.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {bursaries.map(b => {
            const c = colorMap[b.colorClass]
            return (
              <div key={b.id} style={{
                background: 'white', border: '1px solid var(--gray-light)',
                borderRadius: 16, padding: '1.5rem', cursor: 'pointer', position: 'relative', overflow: 'hidden',
                transition: 'all 0.25s',
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: c.bar, borderRadius: '16px 16px 0 0' }} />
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 100, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px', background: c.badge, color: c.badgeText }}>
                  {b.badge}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 6, letterSpacing: '-0.3px' }}>{b.title}</h3>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>{b.provider}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    { label: 'Value', value: b.amount },
                    { label: 'Field', value: b.field },
                    { label: 'Deadline', value: b.deadline, urgent: b.status === 'Closing Soon' },
                    { label: 'Status', value: b.status, urgent: b.status === 'Closing Soon' },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                      <span style={{ color: 'var(--text-muted)' }}>{row.label}</span>
                      <span style={{ fontWeight: 500, color: row.urgent ? '#E53E3E' : 'var(--navy)' }}>{row.value}</span>
                    </div>
                  ))}
                </div>
                <Link href={`/funding`} style={{
                  marginTop: 16, display: 'block', width: '100%', padding: 10,
                  background: 'var(--navy)', color: 'white', border: 'none', borderRadius: 8,
                  fontSize: 13, fontWeight: 600, cursor: 'pointer', textAlign: 'center', textDecoration: 'none',
                }}>
                  View &amp; Apply →
                </Link>
              </div>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link href="/funding" style={{
            display: 'inline-block', background: 'transparent', border: '2px solid var(--navy)',
            color: 'var(--navy)', padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600,
            cursor: 'pointer', textDecoration: 'none',
          }}>
            View All 500+ Bursaries →
          </Link>
        </div>
      </div>
    </section>
  )
}
