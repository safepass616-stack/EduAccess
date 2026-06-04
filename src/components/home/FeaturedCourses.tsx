import Link from 'next/link'

const courses = [
  { id: 1, emoji: '💻', title: 'Web Development Fundamentals', provider: 'EduAccessNPO', lessons: 12, duration: '6 hrs', level: 'Beginner', tag: 'Technology', tagColor: '#3B82F6' },
  { id: 2, emoji: '📊', title: 'Financial Literacy for Youth', provider: 'Old Mutual Foundation', lessons: 8, duration: '4 hrs', level: 'Beginner', tag: 'Finance', tagColor: 'var(--emerald)' },
  { id: 3, emoji: '🎤', title: 'Public Speaking & Leadership', provider: 'Toastmasters SA', lessons: 10, duration: '5 hrs', level: 'Intermediate', tag: 'Soft Skills', tagColor: 'var(--orange)' },
]

export default function FeaturedCourses() {
  return (
    <section style={{ background: 'white', padding: '5rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--orange)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem' }}>
            <span style={{ width: 20, height: 2, background: 'var(--orange)', borderRadius: 1, display: 'inline-block' }} />
            Digital Learning
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy)', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: '1rem' }}>Free Courses to Build Real Skills</h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 560 }}>
            From coding to financial literacy — earn certificates that employers and universities recognise.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {courses.map(c => (
            <div key={c.id} style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s' }}>
              <div style={{ background: 'var(--navy)', height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>
                {c.emoji}
              </div>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: `${c.tagColor}18`, color: c.tagColor, marginBottom: 10 }}>
                  {c.tag}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 8, letterSpacing: '-0.3px' }}>{c.title}</h3>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>{c.provider}</div>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                  <span>📚 {c.lessons} lessons</span>
                  <span>⏱ {c.duration}</span>
                  <span>📈 {c.level}</span>
                </div>
                <Link href="/learn" style={{
                  display: 'block', width: '100%', padding: '10px', textAlign: 'center',
                  background: 'var(--emerald)', color: 'white', borderRadius: 8,
                  fontSize: 13, fontWeight: 600, textDecoration: 'none',
                }}>
                  Enroll Free →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link href="/learn" style={{
            display: 'inline-block', background: 'transparent', border: '2px solid var(--navy)',
            color: 'var(--navy)', padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600,
            textDecoration: 'none',
          }}>
            Browse All 120+ Courses →
          </Link>
        </div>
      </div>
    </section>
  )
}
