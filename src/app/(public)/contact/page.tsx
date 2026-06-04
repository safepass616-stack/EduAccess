import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <section style={{ padding: '5rem 2rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--navy)', letterSpacing: '-1px', marginBottom: '1rem' }}>Get In Touch</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7 }}>Questions about bursaries, partnerships, or the platform? We&apos;d love to hear from you.</p>
          </div>
          <div style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 20, padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { label: 'Your name', type: 'text', placeholder: 'Thabo Mokoena' },
              { label: 'Email address', type: 'email', placeholder: 'you@example.com' },
              { label: 'Subject', type: 'text', placeholder: 'Partnership enquiry / Bursary question / ...' },
            ].map(f => (
              <div key={f.label}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--navy)', marginBottom: 6 }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--gray-light)', borderRadius: 10, fontSize: 14, outline: 'none', fontFamily: 'var(--font-dm)' }} />
              </div>
            ))}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--navy)', marginBottom: 6 }}>Message</label>
              <textarea rows={5} placeholder="Tell us how we can help..." style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--gray-light)', borderRadius: 10, fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'var(--font-dm)' }} />
            </div>
            <button style={{ padding: '13px', background: 'var(--emerald)', color: 'white', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              Send Message →
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
