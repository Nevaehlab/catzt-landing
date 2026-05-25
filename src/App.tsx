import './App.css'

const APP_URL = 'https://start.catzt.com'

/* ─── tiny helpers ─── */
const s = (obj: React.CSSProperties) => obj

/* ─── ICONS (inline SVG) ─── */
function IconBox()     { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg> }
function IconPeople()  { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> }
function IconChart()   { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> }
function IconStar()    { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> }
function IconArrow()   { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg> }

/* ─── FEATURES data ─── */
const FEATURES = [
  {
    icon: <IconBox />,
    title: 'Inventory Real-Time',
    desc:  'Pantau stok, atur minimum stok, dan terima notifikasi otomatis saat produk hampir habis.',
    color: '#b4ff5a',
  },
  {
    icon: <IconPeople />,
    title: 'Kelola Piutang',
    desc:  'Catat piutang pelanggan, tandai lunas, dan follow up via WhatsApp langsung dari app.',
    color: '#a08bff',
  },
  {
    icon: <IconChart />,
    title: 'Laporan Instan',
    desc:  'Lihat ringkasan penjualan, produk terlaris, dan tren bisnis dalam satu halaman.',
    color: '#5ae6d4',
  },
  {
    icon: <IconStar />,
    title: 'Coin & Streak',
    desc:  'Dapatkan koin setiap hari aktif, naikkan level, dan jaga streak bisnis kamu tetap hidup.',
    color: '#ffc850',
  },
]

/* ─── APP SCREEN MOCKUP ─── */
function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div style={s({
      width: 260, height: 540,
      borderRadius: 36,
      background: '#111',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 0 0 8px rgba(0,0,0,0.7), 0 0 0 9px rgba(255,255,255,0.05), 0 40px 80px -20px rgba(0,0,0,0.9)',
      overflow: 'hidden',
      position: 'relative',
      flexShrink: 0,
    })}>
      {/* notch */}
      <div style={s({ position:'absolute', top:0, left:'50%', transform:'translateX(-50%)', width:90, height:22, background:'#000', borderRadius:'0 0 14px 14px', zIndex:10 })} />
      <div style={s({ width:'100%', height:'100%', overflow:'hidden' })}>
        {children}
      </div>
    </div>
  )
}

/* ─── SCREEN: Header mockup ─── */
function ScreenMain() {
  return (
    <div style={s({ background:'#0c0c0c', height:'100%', padding:'28px 16px 16px', display:'flex', flexDirection:'column', gap:10 })}>
      {/* header */}
      <div style={s({ display:'flex', alignItems:'center', justifyContent:'space-between' })}>
        <span style={s({ fontSize:9, fontFamily:'var(--mono)', color:'rgba(180,255,90,0.8)', background:'rgba(180,255,90,0.1)', border:'1px solid rgba(180,255,90,0.2)', borderRadius:999, padding:'2px 8px' })}>🔥 7 hari</span>
        <span style={s({ fontSize:11, fontFamily:'var(--mono)', color:'#b4ff5a', fontWeight:700 })}>✦ 420</span>
      </div>
      <div style={s({ fontSize:9, color:'rgba(255,255,255,0.4)', textTransform:'uppercase', letterSpacing:'0.08em', marginTop:2 })}>Inventory</div>
      <div style={s({ fontFamily:'var(--display)', fontSize:20, color:'#f0ede8', letterSpacing:'-0.02em', lineHeight:1.1 })}>Warung Bu Sari</div>
      {/* xp bar */}
      <div style={s({ background:'rgba(180,255,90,0.06)', border:'0.5px solid rgba(255,255,255,0.08)', borderRadius:10, padding:'8px 10px' })}>
        <div style={s({ display:'flex', justifyContent:'space-between', marginBottom:5 })}>
          <span style={s({ fontSize:8, color:'rgba(255,255,255,0.35)', textTransform:'uppercase', letterSpacing:'0.06em' })}>Pengalaman</span>
          <span style={s({ fontSize:9, fontFamily:'var(--mono)', color:'rgba(255,255,255,0.4)' })}>48 / 60 XP</span>
        </div>
        <div style={s({ height:4, borderRadius:999, background:'rgba(255,255,255,0.08)', overflow:'hidden' })}>
          <div style={s({ width:'80%', height:'100%', borderRadius:999, background:'linear-gradient(90deg,#b4ff5a,#5ae090)' })} />
        </div>
      </div>
      {/* product cards */}
      {[
        { name:'Kopi Arabika 250g', stock:42, min:20, ok:true },
        { name:'Teh Melati Kotak', stock:6,  min:10, ok:false },
        { name:'Gula Pasir 1kg',   stock:31, min:15, ok:true },
      ].map((p, i) => (
        <div key={i} style={s({ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.04)', border:'0.5px solid rgba(255,255,255,0.07)', borderRadius:12, padding:'8px 10px' })}>
          <div style={s({ width:28, height:28, borderRadius:8, background:p.ok ? 'rgba(180,255,90,0.1)' : 'rgba(255,96,96,0.1)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 })}>
            <span style={{ fontSize:13 }}>📦</span>
          </div>
          <div style={s({ flex:1, minWidth:0 })}>
            <div style={s({ fontSize:10, fontWeight:600, color:'#f0ede8', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis' })}>{p.name}</div>
            <div style={s({ fontSize:9, color:'rgba(255,255,255,0.4)', marginTop:1 })}>Stok {p.stock} unit</div>
          </div>
          <div style={s({ fontSize:9, fontFamily:'var(--mono)', fontWeight:700, color: p.ok ? '#b4ff5a' : '#ff6060', flexShrink:0 })}>{p.ok ? 'OK' : 'LOW'}</div>
        </div>
      ))}
      {/* bottom nav */}
      <div style={s({ marginTop:'auto', borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:10, display:'flex', justifyContent:'space-around' })}>
        {['📦','📋','📊','👤'].map((ic, i) => (
          <div key={i} style={s({ display:'flex', flexDirection:'column', alignItems:'center', gap:2 })}>
            <span style={{ fontSize:16 }}>{ic}</span>
            <div style={s({ width: i===0 ? 16 : 4, height:2, borderRadius:999, background: i===0 ? '#b4ff5a' : 'rgba(255,255,255,0.2)' })} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═══════════════════════════════
   MAIN COMPONENT
═══════════════════════════════ */
export default function App() {
  return (
    <div style={s({ minHeight:'100vh', display:'flex', flexDirection:'column' })}>

      {/* ── NAVBAR ── */}
      <nav style={s({
        position:'sticky', top:0, zIndex:50,
        background:'rgba(12,12,12,0.85)',
        backdropFilter:'blur(20px)',
        WebkitBackdropFilter:'blur(20px)',
        borderBottom:'1px solid rgba(255,255,255,0.07)',
        padding:'0 clamp(20px,5vw,64px)',
        height:60,
        display:'flex', alignItems:'center', justifyContent:'space-between',
      })}>
        <span style={s({ fontFamily:'var(--display)', fontSize:22, fontWeight:400, letterSpacing:'-0.03em',
          background:'linear-gradient(160deg,#fff 0%,rgba(255,255,255,0.55) 100%)',
          WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent',
        })}>Catzt</span>

        <a
          href={APP_URL}
          style={s({
            fontSize:13, fontWeight:600,
            color:'var(--mint)',
            border:'1px solid rgba(180,255,90,0.3)',
            borderRadius:999,
            padding:'6px 16px',
            transition:'all 0.2s',
          })}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(180,255,90,0.1)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
        >
          Masuk ke App →
        </a>
      </nav>

      {/* ── HERO ── */}
      <section style={s({
        position:'relative', overflow:'hidden',
        padding:'clamp(80px,12vw,140px) clamp(20px,5vw,64px) clamp(60px,10vw,120px)',
        display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
        gap:28,
      })}>
        {/* ambient glow */}
        <div style={s({ position:'absolute', top:'10%', left:'50%', transform:'translateX(-50%)',
          width:'min(800px,120vw)', height:'min(600px,80vw)',
          background:'radial-gradient(ellipse at center, rgba(100,180,30,0.22) 0%, rgba(180,255,90,0.08) 45%, transparent 70%)',
          pointerEvents:'none',
        })} />

        <div style={s({ position:'relative', display:'flex', flexDirection:'column', alignItems:'center', gap:12 })}>
          <span style={s({ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase',
            color:'var(--mint)', background:'rgba(180,255,90,0.1)', border:'1px solid rgba(180,255,90,0.25)',
            borderRadius:999, padding:'4px 14px',
          })}>Gratis · No Credit Card</span>

          <h1 style={s({
            fontFamily:'var(--display)', fontWeight:400,
            fontSize:'clamp(72px,13vw,160px)',
            lineHeight:0.92, letterSpacing:'-0.04em',
            background:'linear-gradient(160deg, #fff 0%, rgba(255,255,255,0.5) 100%)',
            WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent',
          })}>Catzt</h1>

          <p style={s({ fontSize:'clamp(15px,2.5vw,20px)', color:'var(--soft)', maxWidth:480, lineHeight:1.6, fontWeight:400 })}>
            Aplikasi inventory untuk UMKM. Pantau stok, catat piutang, dan lihat laporan bisnis kamu — dari satu tempat.
          </p>
        </div>

        {/* CTA */}
        <div style={s({ display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center' })}>
          <a
            href={APP_URL}
            style={s({
              display:'inline-flex', alignItems:'center', gap:8,
              fontSize:15, fontWeight:700,
              background:'var(--mint)', color:'#0a1a00',
              border:'none', borderRadius:999,
              padding:'14px 28px',
              boxShadow:'0 0 40px rgba(180,255,90,0.35)',
              transition:'all 0.2s',
            })}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 60px rgba(180,255,90,0.55)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(180,255,90,0.35)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
          >
            Coba Aplikasi <IconArrow />
          </a>
          <a
            href="#fitur"
            style={s({
              display:'inline-flex', alignItems:'center', gap:8,
              fontSize:15, fontWeight:600, color:'var(--soft)',
              background:'rgba(255,255,255,0.05)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:999, padding:'14px 24px',
              transition:'all 0.2s',
            })}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.09)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)' }}
          >
            Lihat Fitur
          </a>
        </div>

        {/* stat chips */}
        <div style={s({ display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center', marginTop:8 })}>
          {['Free selamanya untuk fitur dasar', 'Tanpa kartu kredit', 'Setup 2 menit'].map((t, i) => (
            <span key={i} style={s({ fontSize:11, color:'var(--mute)', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:999, padding:'4px 12px' })}>
              ✓ {t}
            </span>
          ))}
        </div>
      </section>

      {/* ── PREVIEW ── */}
      <section style={s({
        padding:'clamp(60px,8vw,100px) clamp(20px,5vw,64px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        gap:'clamp(32px,5vw,80px)',
        flexWrap:'wrap',
        background:'linear-gradient(180deg,transparent 0%,rgba(180,255,90,0.03) 50%,transparent 100%)',
      })}>
        <div style={s({ maxWidth:420, display:'flex', flexDirection:'column', gap:16 })}>
          <div style={s({ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--mute)' })}>Preview App</div>
          <h2 style={s({ fontFamily:'var(--display)', fontSize:'clamp(28px,4vw,42px)', fontWeight:400, letterSpacing:'-0.03em', color:'var(--ink)', lineHeight:1.15 })}>
            Semuanya dalam genggaman
          </h2>
          <p style={s({ fontSize:14, color:'var(--soft)', lineHeight:1.7 })}>
            Dari stok harian sampai laporan bulanan — Catzt dirancang khusus untuk pemilik UMKM yang ingin kendali penuh tanpa ribet.
          </p>
          <ul style={s({ listStyle:'none', display:'flex', flexDirection:'column', gap:8, marginTop:4 })}>
            {['Notifikasi stok hampir habis', 'Follow up piutang via WA', 'Laporan penjualan otomatis', 'Coin & streak harian'].map((item, i) => (
              <li key={i} style={s({ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'var(--soft)' })}>
                <span style={s({ color:'var(--mint)', fontWeight:700, flexShrink:0 })}>✓</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* phone mockup */}
        <div style={s({ position:'relative' })}>
          {/* shadow phone behind */}
          <div style={s({ position:'absolute', top:24, left:24, width:260, height:540, borderRadius:36, background:'rgba(180,255,90,0.06)', border:'1px solid rgba(180,255,90,0.12)' })} />
          <PhoneMockup>
            <ScreenMain />
          </PhoneMockup>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="fitur" style={s({
        padding:'clamp(60px,8vw,100px) clamp(20px,5vw,64px)',
        display:'flex', flexDirection:'column', alignItems:'center', gap:40,
      })}>
        <div style={s({ textAlign:'center', display:'flex', flexDirection:'column', gap:8 })}>
          <div style={s({ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--mute)' })}>Fitur Unggulan</div>
          <h2 style={s({ fontFamily:'var(--display)', fontSize:'clamp(28px,4vw,42px)', fontWeight:400, letterSpacing:'-0.03em', color:'var(--ink)' })}>Semua yang kamu butuhkan</h2>
          <p style={s({ fontSize:14, color:'var(--soft)', maxWidth:480 })}>Catzt punya semua fitur esensial untuk mengelola bisnis kecil dan menengah kamu.</p>
        </div>

        <div style={s({
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))',
          gap:16, width:'100%', maxWidth:900,
        })}>
          {FEATURES.map((f, i) => (
            <div key={i} style={s({
              background:'rgba(255,255,255,0.04)',
              border:'1px solid rgba(255,255,255,0.08)',
              borderRadius:20, padding:24,
              display:'flex', flexDirection:'column', gap:12,
              transition:'border-color 0.2s, transform 0.2s',
            })}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = `color-mix(in srgb, ${f.color} 30%, transparent)`
                el.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(255,255,255,0.08)'
                el.style.transform = 'translateY(0)'
              }}
            >
              <div style={s({
                width:40, height:40, borderRadius:12,
                background:`color-mix(in srgb, ${f.color} 12%, transparent)`,
                border:`1px solid color-mix(in srgb, ${f.color} 25%, transparent)`,
                display:'flex', alignItems:'center', justifyContent:'center',
                color: f.color,
              })}>
                {f.icon}
              </div>
              <div>
                <div style={s({ fontSize:15, fontWeight:700, color:'var(--ink)', marginBottom:4 })}>{f.title}</div>
                <div style={s({ fontSize:13, color:'var(--soft)', lineHeight:1.6 })}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section style={s({
        padding:'clamp(60px,8vw,100px) clamp(20px,5vw,64px)',
        display:'flex', flexDirection:'column', alignItems:'center', gap:24, textAlign:'center',
        background:'rgba(255,255,255,0.02)', borderTop:'1px solid rgba(255,255,255,0.06)', borderBottom:'1px solid rgba(255,255,255,0.06)',
      })}>
        <div style={s({ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--mute)' })}>Tentang Kami</div>
        <h2 style={s({ fontFamily:'var(--display)', fontSize:'clamp(28px,4vw,42px)', fontWeight:400, letterSpacing:'-0.03em', color:'var(--ink)', maxWidth:600 })}>
          Dibangun untuk UMKM Indonesia
        </h2>
        <p style={s({ fontSize:15, color:'var(--soft)', maxWidth:560, lineHeight:1.8 })}>
          Catzt lahir dari kebutuhan nyata pemilik warung dan toko kecil yang butuh tools bisnis — tapi sederhana, terjangkau, dan benar-benar paham cara kerja UMKM lokal.
        </p>
        <p style={s({ fontSize:14, color:'var(--mute)', maxWidth:480, lineHeight:1.7 })}>
          Mulai dari inventory, piutang, sampai laporan — semua dirancang buat yang tidak punya waktu belajar software rumit.
        </p>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={s({
        padding:'clamp(80px,10vw,120px) clamp(20px,5vw,64px)',
        display:'flex', flexDirection:'column', alignItems:'center', gap:20, textAlign:'center',
        position:'relative', overflow:'hidden',
      })}>
        <div style={s({ position:'absolute', bottom:'-20%', left:'50%', transform:'translateX(-50%)',
          width:'min(600px,100vw)', height:300,
          background:'radial-gradient(ellipse at center bottom, rgba(180,255,90,0.15) 0%, transparent 70%)',
          pointerEvents:'none',
        })} />

        <h2 style={s({ fontFamily:'var(--display)', fontSize:'clamp(32px,5vw,56px)', fontWeight:400, letterSpacing:'-0.03em', color:'var(--ink)', lineHeight:1.1 })}>
          Siap coba sekarang?
        </h2>
        <p style={s({ fontSize:15, color:'var(--soft)', maxWidth:380 })}>Gratis. Tidak perlu kartu kredit. Mulai dalam 2 menit.</p>
        <a
          href={APP_URL}
          style={s({
            display:'inline-flex', alignItems:'center', gap:8,
            fontSize:16, fontWeight:700,
            background:'var(--mint)', color:'#0a1a00',
            borderRadius:999, padding:'16px 36px',
            boxShadow:'0 0 60px rgba(180,255,90,0.4)',
            transition:'all 0.2s',
            marginTop:8,
          })}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow='0 0 80px rgba(180,255,90,0.6)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform='translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow='0 0 60px rgba(180,255,90,0.4)' }}
        >
          Coba Aplikasi <IconArrow />
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer style={s({
        borderTop:'1px solid rgba(255,255,255,0.06)',
        padding:'28px clamp(20px,5vw,64px)',
        display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12,
      })}>
        <span style={s({ fontFamily:'var(--display)', fontSize:18, fontWeight:400, letterSpacing:'-0.02em', color:'rgba(255,255,255,0.5)' })}>Catzt</span>
        <span style={s({ fontSize:11, color:'var(--mute)' })}>© 2026 Catzt. Untuk UMKM Indonesia.</span>
        <a href={APP_URL} style={s({ fontSize:12, color:'var(--mint)', fontWeight:600 })}>start.catzt.com →</a>
      </footer>

    </div>
  )
}
