export default function DashboardPage() {
  return (
    <div style={{ padding: '2rem' }}>
      {/* Welcome banner */}
      <div style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #1a3a5c 100%)', borderRadius: 20, padding: '2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '1.6rem', fontWeight: 800, color: 'white', letterSpacing: '-0.5px', marginBottom: 6 }}>
            Welcome back, Thabo! 👋
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>You have 3 bursary deadlines this month. Keep going!</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Your XP</div>
          <div style={{ fontFamily: 'var(--font-sora)', fontSize: 32, fontWeight: 800, color: 'var(--emerald-light)' }}>2,450</div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Applications', value: '5', icon: '📝', color: 'var(--emerald)' },
          { label: 'Courses In Progress', value: '3', icon: '📚', color: 'var(--orange)' },
          { label: 'Streak', value: '7 days', icon: '🔥', color: '#E53E3E' },
          { label: 'Certificates', value: '2', icon: '🏆', color: '#F59E0B' },
        ].map(s => (
          <div key={s.label} style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 16, padding: '1.25rem' }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontFamily: 'var(--font-sora)', fontSize: '1.8rem', fontWeight: 800, color: s.color, letterSpacing: '-1px' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Upcoming deadlines */}
        <div style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 16, padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-sora)', fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: '1rem' }}>⏰ Upcoming Deadlines</h3>
          {[
            { name: 'Sasol Bursary', deadline: '31 Aug 2026', status: 'In Progress', statusColor: 'var(--orange)' },
            { name: 'ABSA Tech Bursary', deadline: '15 Jul 2026', status: 'Not Started', statusColor: '#E53E3E' },
            { name: 'Old Mutual Fund', deadline: '30 Sep 2026', status: 'Complete', statusColor: 'var(--emerald)' },
          ].map(d => (
            <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-light)' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--navy)' }}>{d.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Due: {d.deadline}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: `${d.statusColor}18`, color: d.statusColor }}>{d.status}</span>
            </div>
          ))}
        </div>

        {/* Recommended */}
        <div style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 16, padding: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-sora)', fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: '1rem' }}>✨ Recommended For You</h3>
          {[
            { name: 'Nedbank Youth Bursary', match: '91% match', type: 'Bursary' },
            { name: 'Python for Beginners', match: 'Free course', type: 'Course' },
            { name: 'DBE Curriculum Funding', match: '85% match', type: 'Bursary' },
          ].map(r => (
            <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-light)' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--navy)' }}>{r.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.match}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: '#E8F9F3', color: '#00735A' }}>{r.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
