import Link from 'next/link'

const sidebarLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { href: '/my-bursaries', label: 'My Bursaries', icon: '🎓' },
  { href: '/my-courses', label: 'My Courses', icon: '📚' },
  { href: '/certificates', label: 'Certificates', icon: '🏆' },
  { href: '/ai-assistant', label: 'AI Assistant', icon: '🤖' },
  { href: '/profile', label: 'Profile', icon: '👤' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Sidebar */}
      <aside style={{ width: 240, background: 'var(--navy)', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#00A86B,#00C97F)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white', fontFamily: 'var(--font-sora)' }}>EA</div>
            <span style={{ fontFamily: 'var(--font-sora)', fontWeight: 700, fontSize: 14, color: 'white' }}>EduAccess<span style={{ color: '#00C97F' }}>NPO</span></span>
          </Link>
        </div>
        <nav style={{ padding: '1rem', flex: 1 }}>
          {sidebarLinks.map(link => (
            <Link key={link.href} href={link.href} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              borderRadius: 10, marginBottom: 4, textDecoration: 'none',
              color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: 400,
              transition: 'all 0.2s',
            }}>
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <Link href="/login" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, textDecoration: 'none', color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            🚪 Sign Out
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflow: 'auto' }}>
        {children}
      </main>
    </div>
  )
}
