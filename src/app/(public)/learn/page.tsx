import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'

const courses = [
  { id: 1, emoji: '💻', title: 'Web Development Fundamentals', provider: 'EduAccessNPO', lessons: 12, duration: '6 hrs', level: 'Beginner', category: 'Technology' },
  { id: 2, emoji: '📊', title: 'Financial Literacy for Youth', provider: 'Old Mutual Foundation', lessons: 8, duration: '4 hrs', level: 'Beginner', category: 'Finance' },
  { id: 3, emoji: '🎤', title: 'Public Speaking & Leadership', provider: 'Toastmasters SA', lessons: 10, duration: '5 hrs', level: 'Intermediate', category: 'Soft Skills' },
  { id: 4, emoji: '🐍', title: 'Python Programming Basics', provider: 'EduAccessNPO', lessons: 15, duration: '8 hrs', level: 'Beginner', category: 'Technology' },
  { id: 5, emoji: '📝', title: 'CV & Job Application Writing', provider: 'Harambee Youth', lessons: 6, duration: '3 hrs', level: 'Beginner', category: 'Career' },
  { id: 6, emoji: '🏥', title: 'Community Health Awareness', provider: 'Dept. of Health SA', lessons: 9, duration: '4.5 hrs', level: 'Beginner', category: 'Health' },
]

export default function LearnPage() {
  return (
    <>
      <Navbar />
      <div style={{ background: 'var(--navy)', padding: '4rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '2.8rem', fontWeight: 800, color: 'white', letterSpacing: '-1.5px', marginBottom: '1rem' }}>
          Free <span style={{ color: 'var(--orange-light)' }}>Courses</span> to Build Real Skills
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: 1.7 }}>
          Earn certificates recognised by top employers and universities — completely free.
        </p>
      </div>
      <section style={{ padding: '4rem 2rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {courses.map(c => (
            <div key={c.id} style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ background: 'var(--navy)', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>{c.emoji}</div>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: '#E8F9F3', color: '#00735A', display: 'inline-block', marginBottom: 10 }}>{c.category}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>{c.title}</h3>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>{c.provider}</div>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                  <span>📚 {c.lessons} lessons</span>
                  <span>⏱ {c.duration}</span>
                  <span>📈 {c.level}</span>
                </div>
                <Link href="/register" style={{ display: 'block', width: '100%', padding: 10, textAlign: 'center', background: 'var(--emerald)', color: 'white', borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
                  Enroll Free →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}
