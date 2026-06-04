import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'white', padding: '4rem 2rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#00A86B,#00C97F)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-sora)', fontWeight: 800, fontSize: 16, color: 'white' }}>EA</div>
            <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: 16 }}>EduAccess<span style={{ color: '#00C97F' }}>NPO</span></span>
          </div>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 280 }}>
            South Africa&apos;s digital gateway to education, skills, and opportunity. Empowering youth from every corner of the country.
          </p>
        </div>

        {[
          { title: 'Platform', links: ['Funding Hub', 'Digital Learning', 'Career Center', 'Community', 'AI Assistant'] },
          { title: 'Resources', links: ['NSFAS Guide', 'CV Templates', 'Study Guides', 'Past Papers', 'University Guide'] },
          { title: 'Organisation', links: ['About Us', 'Our Impact', 'Partner With Us', 'Donate', 'Contact'] },
        ].map(col => (
          <div key={col.title}>
            <h5 style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, fontSize: 13, marginBottom: '1rem', letterSpacing: '-0.2px' }}>{col.title}</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {col.links.map(l => (
                <li key={l}>
                  <Link href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>© 2026 EduAccessNPO. Non-profit organisation registered in South Africa.</p>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>NPO Reg: 2023/001234/NPC · PBO: 123456789</span>
      </div>
    </footer>
  )
}
