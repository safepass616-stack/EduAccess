import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const bursaries = [
  { id: 1, title: 'Sasol Bursary Programme', provider: 'Sasol SA', amount: 'R180,000/year', field: 'Engineering & Chemistry', deadline: '31 Aug 2026', status: 'Open', type: 'Full Bursary', color: 'var(--emerald)' },
  { id: 2, title: 'Old Mutual Education Fund', provider: 'Old Mutual Foundation', amount: 'R120,000/year', field: 'Commerce & Finance', deadline: '30 Sep 2026', status: 'Open', type: 'Full Bursary', color: 'var(--orange)' },
  { id: 3, title: 'ABSA Tech Bursary', provider: 'ABSA Group', amount: 'R150,000/year', field: 'IT & Computer Science', deadline: '15 Jul 2026', status: 'Closing Soon', type: 'Full Bursary', color: '#3B82F6' },
  { id: 4, title: 'NSFAS Student Loan', provider: 'National Student Financial Aid Scheme', amount: 'Up to R130,000', field: 'All Fields', deadline: '30 Nov 2026', status: 'Open', type: 'Loan/Grant', color: '#8B5CF6' },
  { id: 5, title: 'Nedbank Youth Bursary', provider: 'Nedbank Foundation', amount: 'R95,000/year', field: 'Finance & Accounting', deadline: '31 Oct 2026', status: 'Open', type: 'Partial Bursary', color: '#059669' },
  { id: 6, title: 'FirstRand Bursary', provider: 'FirstRand Group', amount: 'R110,000/year', field: 'Engineering & IT', deadline: '28 Feb 2027', status: 'Open', type: 'Full Bursary', color: '#DC2626' },
]

export default function FundingPage() {
  return (
    <>
      <Navbar />
      <div style={{ background: 'var(--navy)', padding: '4rem 2rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '2.8rem', fontWeight: 800, color: 'white', letterSpacing: '-1.5px', marginBottom: '1rem' }}>
            Find Your Perfect <span style={{ color: 'var(--emerald-light)' }}>Bursary</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
            500+ bursaries, scholarships and grants available to South African youth. Filter by field, institution, and value.
          </p>
          <div style={{ display: 'flex', gap: 10, maxWidth: 500, margin: '0 auto' }}>
            <input placeholder="Search bursaries..." style={{ flex: 1, padding: '13px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: 14, outline: 'none' }} />
            <button style={{ padding: '13px 24px', background: 'var(--emerald)', color: 'white', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Search</button>
          </div>
        </div>
      </div>

      <section style={{ padding: '4rem 2rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
            {bursaries.map(b => (
              <div key={b.id} style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 16, padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: b.color }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: `${b.color}18`, color: b.color }}>{b.type}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: b.status === 'Closing Soon' ? '#FEF2F2' : '#F0FDF4', color: b.status === 'Closing Soon' ? '#E53E3E' : '#15803D' }}>{b.status}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{b.title}</h3>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>{b.provider}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                  {[['Value', b.amount], ['Field', b.field], ['Deadline', b.deadline]].map(([l, v]) => (
                    <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                      <span style={{ color: 'var(--text-muted)' }}>{l}</span>
                      <span style={{ fontWeight: 500, color: 'var(--navy)' }}>{v}</span>
                    </div>
                  ))}
                </div>
                <button style={{ width: '100%', padding: 10, background: 'var(--navy)', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  View &amp; Apply →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
