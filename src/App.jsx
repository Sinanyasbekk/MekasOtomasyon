import React, { useEffect, useState } from 'react'
import brands from './brands.json'
import { legalDocuments } from './legal.js'

const asset = (name) => `/assets/${name}`
const logo = asset('2016767f-f312-44e7-b6c0-e176bfe24a4b-e1783272997809.png')
const address = 'Sanayi Mah. 60021 Nolu Cadde No:22 Şehitkamil / Gaziantep'
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)

const services = [
  { n: '01', id: 'otomasyon', title: 'Endüstriyel otomasyon', text: 'Üretim süreçlerine uygun kontrol sistemleri, PLC programlama ve anahtar teslim devreye alma çözümleri.' },
  { n: '02', id: 'elektrik-sistemleri', title: 'Elektrik sistemleri', text: 'Elektrik dağıtımı, koruma ve güç yönetimi için proje ihtiyaçlarına uygun sistem ve ekipmanlar.' },
  { n: '03', id: 'muhendislik', title: 'Mühendislik danışmanlığı', text: 'Teknik analizden doğru ürün seçimine, projelendirmeden uygulamaya uzanan mühendislik desteği.' },
  { n: '04', id: 'urun-tedarigi', title: 'Ürün tedariği', text: 'Uluslararası markalardan ihtiyacınıza uygun elektrik ve otomasyon komponentlerinin güvenilir tedariği.' },
]

const applications = [
  { title: 'Robotik', image: 'Endustriyel-Otomasyonun-1-1170x684-1.webp', text: 'Robotik üretim hatları ve kontrol altyapısı' },
  { title: 'Gıda paketleme', image: 'gida-paketleme.webp', text: 'Paketleme hatlarında verimli otomasyon' },
  { title: 'Metal işleme', image: 'metal-isleme.webp', text: 'Hassas üretim için elektrik ve kontrol' },
  { title: 'Tekstil', image: 'tekstil.png', text: 'Tekstil makinelerine yönelik çözümler' },
  { title: 'Vinç', image: 'ChatGPT-Image-5-Tem-2026-21_27_03.png', text: 'Güvenilir hareket ve kumanda sistemleri' },
  { title: 'Plastik ambalaj', image: 'Plastik-ambalaj-uretimi1.jpg', text: 'Ambalaj üretiminde süreç kontrolü' },
]

function Arrow({ diagonal = false }) { return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span> }

function BrandHeader({ legal = false }) {
  const [open, setOpen] = useState(false)
  const home = legal ? '/' : '#ust'
  const nav = [
    ['Hakkımızda', legal ? '/#hakkimizda' : '#hakkimizda'],
    ['Hizmetler', legal ? '/#hizmetler' : '#hizmetler'],
    ['Uygulamalar', legal ? '/#uygulamalar' : '#uygulamalar'],
    ['İş ortakları', legal ? '/#is-ortaklari' : '#is-ortaklari'],
    ['İletişim', legal ? '/#iletisim' : '#iletisim'],
  ]
  return <header className="site-header">
    <div className="container header-inner">
      <a className="brand" href={home} aria-label="MEKAS Otomasyon ana sayfa"><img src={logo} alt="MEKAS Electric and Automation" /></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)} aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}><span /><span /><span /></button>
      <nav id="primary-nav" className={open ? 'nav open' : 'nav'} aria-label="Ana menü">
        {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="button button-small header-cta" href={legal ? '/#iletisim' : '#iletisim'}>Teklif Al <Arrow diagonal /></a>
    </div>
  </header>
}

function Footer({ legal = false }) {
  const prefix = legal ? '/' : ''
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand"><img src={logo} alt="MEKAS Otomasyon" /><p>Endüstriyel güç, akıllı çözümler. Projenizin her aşamasında teknik çözüm ortağınız.</p></div>
      <div><h3>Keşfedin</h3><a href={`${prefix}#hakkimizda`}>Hakkımızda</a><a href={`${prefix}#hizmetler`}>Hizmetler</a><a href={`${prefix}#uygulamalar`}>Uygulama alanları</a><a href={`${prefix}#is-ortaklari`}>İş ortakları</a></div>
      <div><h3>İletişim</h3><a href="tel:+905393371924">0 (539) 337 19 24</a><a href="mailto:info@mekasotomasyon.com">info@mekasotomasyon.com</a><a href={mapUrl} target="_blank" rel="noopener noreferrer">{address} <Arrow diagonal /></a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} MEKAS Otomasyon. Tüm hakları saklıdır.</span><a href="/kvkk/">KVKK ve gizlilik metinleri</a></div>
  </footer>
}

function QuoteForm() {
  const [status, setStatus] = useState('')
  const [statusKind, setStatusKind] = useState('')
  const [subject, setSubject] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const configuredFormId = import.meta.env.VITE_FORMSPREE_ID?.trim() || ''
  const formId = /^[a-z0-9]{8,}$/i.test(configuredFormId) ? configuredFormId : ''
  useEffect(() => {
    const fromHash = new URLSearchParams(window.location.search).get('konu')
    if (fromHash) setSubject(fromHash)
  }, [])
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('')
    setStatusKind('')
    if (formId) {
      setSubmitting(true)
      try {
        const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!response.ok) {
          if (response.status === 429) throw new Error('Çok fazla talep gönderildi. Lütfen biraz bekleyip tekrar deneyin.')
          throw new Error('Talep gönderilemedi. Bilgileriniz formda duruyor; lütfen tekrar deneyin veya bize e-posta gönderin.')
        }
        form.reset()
        setSubject('')
        setStatusKind('success')
        setStatus('Talebiniz gönderildi. En kısa sürede sizinle iletişime geçeceğiz.')
      } catch (error) {
        setStatusKind('error')
        setStatus(error instanceof Error && error.message.startsWith('Çok fazla talep') ? error.message : 'Talep gönderilemedi. Bilgileriniz formda duruyor; lütfen tekrar deneyin veya bize e-posta gönderin.')
      } finally {
        setSubmitting(false)
      }
      return
    }
    const body = [
      `Ad Soyad: ${data.get('name')}`,
      `Firma: ${data.get('company') || 'Belirtilmedi'}`,
      `Telefon: ${data.get('phone')}`,
      `E-posta: ${data.get('email')}`,
      `Konu: ${data.get('subject')}`,
      '',
      `${data.get('message')}`,
    ].join('\n')
    const href = `mailto:info@mekasotomasyon.com?subject=${encodeURIComponent(`MEKAS Teklif Talebi: ${data.get('subject')}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatusKind('info')
    setStatus('E-posta uygulamanızda teklif taslağı açıldı. Göndermek için e-postayı onaylayın.')
  }
  return <form className="quote-form" onSubmit={submit}>
    <div className="form-top"><span className="eyebrow">PROJENİZİ KONUŞALIM</span><h3>Teklif talebinizi iletin.</h3><p>İhtiyacınızı yazın; doğru çözümü birlikte belirleyelim.</p></div>
    <div className="form-grid">
      <label>Ad Soyad <span>*</span><input name="name" autoComplete="name" required placeholder="Adınız ve soyadınız" /></label>
      <label>Firma<input name="company" autoComplete="organization" placeholder="Firma adı" /></label>
      <label>Telefon <span>*</span><input name="phone" autoComplete="tel" type="tel" required placeholder="0 (5__) ___ __ __" /></label>
      <label>E-posta <span>*</span><input name="email" autoComplete="email" type="email" required placeholder="ornek@firma.com" /></label>
    </div>
    <label>Talep konusu <span>*</span><select name="subject" required value={subject} onChange={e => setSubject(e.target.value)}><option value="">Seçiniz</option><option>Endüstriyel otomasyon</option><option>Elektrik sistemleri</option><option>Mühendislik danışmanlığı</option><option>Ürün tedariği</option>{applications.map(item => <option key={item.title}>{item.title}</option>)}</select></label>
    <label>Ürün veya proje ihtiyacınız <span>*</span><textarea name="message" rows="4" required placeholder="İhtiyacınızı kısaca anlatın..." /></label>
    <label className="consent"><input type="checkbox" name="kvkk_acknowledged" value="yes" required /><span><a href="/kvkk/" target="_blank" rel="noopener noreferrer">İletişim Formu Aydınlatma Metni</a>'ni okudum. *</span></label>
    <button className="button form-submit" type="submit" disabled={submitting}>{submitting ? 'Gönderiliyor...' : formId ? 'Teklif talebi gönder' : 'E-posta taslağı oluştur'} <Arrow diagonal /></button>
    {!formId && <p className="form-note">Form gönderimi hazırlanıyor. Bu düğme e-posta uygulamanızda gönderilmeye hazır bir taslak açar.</p>}
    {status && <p role={statusKind === 'error' ? 'alert' : 'status'} className={`form-status form-status-${statusKind}`}>{status}</p>}
  </form>
}

function Home() {
  const [expanded, setExpanded] = useState(false)
  return <>
    <BrandHeader />
    <main id="ust">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" />
        <div className="container hero-content">
          <div className="hero-copy"><span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> MEKAS OTOMASYON</span><h1 id="hero-title">Endüstriyel güç.<br /><em>Akıllı çözümler.</em></h1><p>Elektrik, otomasyon ve kontrol sistemlerinde güvenilir ürün tedariği, mühendislik desteği ve anahtar teslim çözümler.</p><div className="hero-actions"><a className="button" href="#iletisim">Projeniz için teklif alın <Arrow diagonal /></a><a className="text-link light" href="#hizmetler">Çözümleri keşfedin <Arrow /></a></div></div>
          <div className="hero-side"><span className="side-rule" /> PROJELENDİRME <span>—</span> TEDARİK <span>—</span> DEVREYE ALMA</div>
        </div>
        <div className="hero-bottom"><div className="container"><span>01 / ENDÜSTRİYEL ÇÖZÜMLER</span><a href="#hakkimizda">Aşağı kaydır <span aria-hidden="true">↓</span></a></div></div>
      </section>

      <section id="hakkimizda" className="section about-section"><div className="container about-grid"><div className="section-intro"><span className="eyebrow">HAKKIMIZDA <span className="small-line" /></span><h2>İşin merkezinde<br /><em>doğru mühendislik.</em></h2></div><div className="about-body"><p className="lead">Elektrik ve elektronik mühendisliği deneyimimizle endüstriyel tesislere, üretim firmalarına ve makine üreticilerine teknik ürün tedariği ve çözüm desteği sunuyoruz.</p><p>Projelendirmeden devreye almaya kadar her aşamada, ihtiyacınıza uygun ürünleri ve güvenilir teknik desteği bir araya getiriyoruz.</p><div className="benefits"><div><b>01</b><span>Teknik ihtiyaçlara uygun mühendislik çözümleri</span></div><div><b>02</b><span>Global markalara erişim ve güvenilir tedarik</span></div><div><b>03</b><span>Ürün seçiminden devreye almaya destek</span></div></div><a className="text-link" href="#iletisim">Birlikte çalışalım <Arrow diagonal /></a></div></div></section>

      <section id="hizmetler" className="section services-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">NELER YAPIYORUZ <span className="small-line" /></span><h2>İhtiyacınıza özel<br /><em>teknik çözümler.</em></h2></div><p>Üretim süreçlerinizi destekleyen elektrik, otomasyon ve tedarik hizmetleri.</p></div><div className="service-grid">{services.map((item) => <article className="service-card" id={item.id} key={item.n}><span className="service-index">{item.n} / 04</span><div className="service-icon" aria-hidden="true">{item.n === '01' ? '⌘' : item.n === '02' ? '⚡' : item.n === '03' ? '◇' : '▣'}</div><h3>{item.title}</h3><p>{item.text}</p><a href={`/?konu=${encodeURIComponent(item.title[0].toUpperCase() + item.title.slice(1))}#iletisim`} aria-label={`${item.title} için teklif alın`}>Teklif isteyin <Arrow diagonal /></a></article>)}</div></div></section>

      <section id="uygulamalar" className="section applications-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">UYGULAMA ALANLARI <span className="small-line" /></span><h2>Her sektöre uygun<br /><em>çözümler.</em></h2></div><p>Farklı üretim ortamlarına yönelik elektrik ve otomasyon desteği.</p></div><div className="application-grid">{applications.map((item, i) => <article className="application-card" key={item.title}><img src={asset(item.image)} alt={`${item.title} uygulama alanı`} loading="lazy" /><div className="application-shade" /><div className="application-content"><span>0{i + 1} / UYGULAMA ALANI</span><h3>{item.title}</h3><p>{item.text}</p><a href={`/?konu=${encodeURIComponent(item.title)}#iletisim`} aria-label={`${item.title} için teklif alın`}><Arrow diagonal /></a></div></article>)}</div></div></section>

      <section className="statement"><div className="container"><span>MEKAS İLE</span><h2>Fikrinizden çalışan sisteme,<br /><em>aynı kararlılıkla.</em></h2><a className="button button-white" href="#iletisim">Çözüm talebi oluştur <Arrow diagonal /></a></div></section>

      <section id="is-ortaklari" className="section partners-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">GÜÇLÜ BİRLİKTELİKLER <span className="small-line" /></span><h2>Güvenilir iş<br /><em>ortakları.</em></h2></div><p>Geniş marka ağımızla projenize uygun ürünleri bir araya getiriyoruz.</p></div><div className="partners-grid">{brands.slice(0, expanded ? 54 : 18).map((brand, i) => <div className="partner-cell" key={`${brand.image}-${i}`}><img src={brand.image} alt={`${brand.name} logosu`} loading={i < 18 ? 'eager' : 'lazy'} /></div>)}</div><div className="partners-action"><button className="outline-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Daha az göster' : 'Tüm markaları göster'} <span aria-hidden="true">{expanded ? '↑' : '↓'}</span></button><span>{expanded ? '54 / 54' : '18 / 54'} marka</span></div></div></section>

      <section id="iletisim" className="section contact-section"><div className="container contact-grid"><div className="contact-info"><span className="eyebrow">İLETİŞİM <span className="small-line" /></span><h2>Projenize birlikte<br /><em>başlayalım.</em></h2><p>Ürün, proje veya teknik ihtiyaçlarınız için bize ulaşın.</p><div className="contact-method"><span>TELEFON</span><a href="tel:+905393371924">0 (539) 337 19 24 <Arrow diagonal /></a></div><div className="contact-method"><span>E-POSTA</span><a href="mailto:info@mekasotomasyon.com">info@mekasotomasyon.com <Arrow diagonal /></a></div><div className="contact-method"><span>ADRES</span><a href={mapUrl} target="_blank" rel="noopener noreferrer">{address} <Arrow diagonal /></a></div></div><QuoteForm /></div></section>
    </main><Footer />
  </>
}

function Legal() {
  const [active, setActive] = useState(0)
  return <><BrandHeader legal /><main className="legal-page"><div className="legal-hero"><div className="container"><span className="eyebrow">MEKAS OTOMASYON</span><h1>KVKK ve gizlilik<br /><em>metinleri.</em></h1><p>Kişisel verilerin işlenmesi ve başvuru hakları hakkında bilgiler.</p></div></div><div className="container legal-layout"><nav className="legal-tabs" aria-label="KVKK metinleri">{legalDocuments.map((doc, i) => <button type="button" className={i === active ? 'active' : ''} onClick={() => setActive(i)} key={doc.title}>{doc.title} <Arrow /></button>)}</nav><article className="legal-document"><span className="eyebrow">0{active + 1} / 06</span><h2>{legalDocuments[active].title}</h2>{legalDocuments[active].content.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</article></div></main><Footer legal /></>
}

export default function App() {
  return window.location.pathname.replace(/\/$/, '') === '/kvkk' ? <Legal /> : <Home />
}
