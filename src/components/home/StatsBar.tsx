export default function StatsBar() {
  const stats = [
    { num: '12,400+', label: 'Youth Registered', color: 'var(--emerald)' },
    { num: '500+', label: 'Bursaries Listed', color: 'var(--navy)' },
    { num: 'R2.4B', label: 'Funding Accessible', color: 'var(--navy)' },
    { num: '120+', label: 'Free Courses', color: 'var(--orange)' },
  ]
  return (
    <div style={{ background: 'white', borderTop: '1px solid var(--gray-light)', borderBottom: '1px solid var(--gray-light)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontFamily: 'var(--font-sora)', fontSize: '2.6rem', fontWeight: 800, color: s.color, letterSpacing: '-2px', lineHeight: 1 }}>{s.num}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, fontWeight: 400 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
