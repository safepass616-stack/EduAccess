import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <section style={{ padding: '5rem 2rem', background: 'var(--navy)', color: 'white', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '3rem', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '1.5rem' }}>
            About <span style={{ color: 'var(--emerald-light)' }}>EduAccessNPO</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
            EduAccessNPO is a South African non-profit organisation dedicated to removing barriers between youth and quality education. We believe every learner — regardless of their background, province, or financial situation — deserves access to information, funding, and skills.
          </p>
        </div>
      </section>
      <section style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {[
            { title: '🎯 Our Mission', body: 'To democratise access to education funding, skills development, and career guidance for every South African youth.' },
            { title: '👁 Our Vision', body: 'A South Africa where no talented learner is left behind due to lack of information or financial resources.' },
            { title: '💡 What We Do', body: 'We aggregate bursary listings, provide free online courses, and deploy AI tools to help learners find the right path.' },
            { title: '🤝 Partnerships', body: 'We work with corporates, government departments, and universities to expand access and impact for youth nationwide.' },
          ].map(item => (
            <div key={item.title} style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 20, padding: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-sora)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 15 }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}
