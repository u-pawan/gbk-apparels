import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import meetingImg from '../assets/image/Meeting.png'
import aboutImg from '../assets/image/about.png'
import ethnicM1 from '../assets/image/Ethinic_m1.png'
import festiveImg from '../assets/image/festive.png'
import fm1 from '../assets/image/fm_1.png'
import fm2 from '../assets/image/fm_2.png'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
}

const stats = [
  { value: '30+', label: 'Years of Craft' },
  { value: '5000+', label: 'Labels Produced' },
  { value: '100%', label: 'Custom Fit' },
  { value: 'Hyderabad', label: 'Proudly From' },
]

const collections = [
  {
    img: fm1,
    alt: 'Formal wear collection by GBK Apparels Hyderabad',
    badge: 'Signature',
    title: 'The Executive Blazer',
    sub: 'Premium Suiting Fabric',
  },
  {
    img: ethnicM1,
    alt: 'Ethnic mens collection by GBK Apparels Hyderabad',
    badge: 'Ethnic',
    title: 'Heritage Sherwani',
    sub: 'Banarasi Silk Blend',
    offset: true,
  },
  {
    img: festiveImg,
    alt: 'Festive wear collection by GBK Apparels Hyderabad',
    badge: 'New Arrival',
    title: 'Festive Collection',
    sub: 'Handcrafted Embroidery',
    offset2: true,
  },
]

export default function Home() {
  useEffect(() => {
    document.title = 'GBK Apparels | Top Label Manufacturer in Hyderabad | Custom Fit Clothing'
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', "GBK Apparels – Hyderabad's premier label manufacturer. Custom ethnic wear, formal suits, corporate uniforms and bespoke garments. Get a perfect fit today.")
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', 'https://gbkapparels.com/')
  }, [])

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-surface">
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-primary font-label text-xs uppercase tracking-widest font-bold">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1", fontSize: '14px' }}>verified</span>
              Hyderabad's Premier Label Manufacturer
            </div>
            <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-[1.1] tracking-tight">
              The Art of <br />
              <span className="italic text-primary">Custom Fit</span>
            </h1>
            <p className="text-lg text-secondary max-w-lg leading-relaxed font-body">
              Experience tailoring that transcends measurements. GBK Apparels blends 30 years of Hyderabad craftsmanship with modern precision engineering — from individual bespoke pieces to large-scale label manufacturing.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/custom-fit"
                className="cta-gradient text-on-primary px-8 py-4 rounded-xl font-label font-bold shadow-2xl shadow-primary/30 flex items-center gap-2 hover:scale-105 transition-transform"
              >
                Start Your Fitting
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
              </Link>
              <Link
                to="/collection"
                className="bg-surface-container-low/80 backdrop-blur-md text-on-surface px-8 py-4 rounded-xl font-label font-bold border border-outline-variant/30 hover:bg-surface-container-high transition-colors"
              >
                View Collection
              </Link>
            </div>
          </div>

          {/* Right image */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-visible editorial-shadow">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-fixed rounded-full blur-3xl opacity-20 pointer-events-none" />
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-surface-container-highest rounded-full blur-3xl opacity-40 pointer-events-none" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <img
                  src={fm2}
                  alt="GBK Apparels custom fit clothing Hyderabad — premium bespoke tailoring"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-8 -left-8 md:-left-12 bg-surface-container-lowest p-5 rounded-2xl shadow-2xl max-w-xs border border-outline-variant/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>straighten</span>
                  </div>
                  <span className="font-headline text-base font-bold">Precise Metrics</span>
                </div>
                <p className="text-xs text-secondary font-label">42+ unique anatomical data points for an unparalleled silhouette.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats band ── */}
      <section className="bg-primary py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-headline text-on-primary font-bold">{s.value}</div>
              <div className="text-xs font-label text-on-primary/70 uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Crafting Excellence Bento ── */}
      <section className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="font-headline text-4xl md:text-5xl mb-4 text-on-surface">Crafting Excellence</h2>
            <p className="text-secondary font-body max-w-xl">
              Every stitch is a testament to our commitment to perfection. We don't just make clothes — we engineer confidence, from single bespoke pieces to bulk label manufacturing in Hyderabad.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6">
            {/* Item 1 – large image */}
            <div className="md:col-span-2 lg:col-span-7 group relative overflow-hidden rounded-3xl bg-surface-container-lowest editorial-shadow">
              <img
                src={aboutImg}
                alt="Premium fabric sourcing GBK Apparels Hyderabad"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative p-10 h-[420px] flex flex-col justify-end">
                <div className="bg-white/40 backdrop-blur-xl p-7 rounded-2xl border border-white/20">
                  <span className="font-label text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Material Sourcing</span>
                  <h3 className="font-headline text-2xl mb-3 text-on-surface">Hyderabad's Finest Weaves</h3>
                  <p className="text-on-surface-variant leading-relaxed text-sm">
                    Handpicked from India's best textile heritage — Banarasi silks, fine suiting fabrics and artisan-woven ethnic cloth.
                  </p>
                </div>
              </div>
            </div>

            {/* Item 2 – text */}
            <div className="md:col-span-2 lg:col-span-5 bg-primary-container p-10 rounded-3xl flex flex-col justify-between text-on-primary-container relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-10">
                <span className="material-symbols-outlined" style={{ fontSize: '10rem' }}>content_cut</span>
              </div>
              <div>
                <h3 className="font-headline text-3xl mb-4">The Master's Cut</h3>
                <p className="text-on-primary-container/80 leading-relaxed font-body">
                  Hand-drafted patterns unique to your profile. From a single custom suit to a corporate uniform rollout of 500+ pieces.
                </p>
              </div>
              <Link to="/our-story" className="inline-flex items-center gap-2 font-label font-bold hover:underline mt-8">
                Explore the process
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_right_alt</span>
              </Link>
            </div>

            {/* Item 3 – icon card */}
            <div className="md:col-span-4 lg:col-span-4 bg-surface-container-highest p-10 rounded-3xl">
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary mb-8 shadow-sm">
                <span className="material-symbols-outlined text-3xl" style={{ fontSize: '30px' }}>straighten</span>
              </div>
              <h3 className="font-headline text-2xl mb-4 text-on-surface">Precision Tailoring</h3>
              <p className="text-secondary leading-relaxed font-body">
                42+ unique body measurements ensure zero gap between design intent and final garment. Bulk orders or individual pieces — same precision every time.
              </p>
            </div>

            {/* Item 4 – dark image */}
            <div className="md:col-span-4 lg:col-span-8 group relative overflow-hidden rounded-3xl bg-surface-container-lowest editorial-shadow h-[280px]">
              <img
                src={meetingImg}
                alt="Corporate uniform manufacturing Hyderabad GBK Apparels"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-on-surface/80 to-transparent p-12 flex flex-col justify-center">
                <h3 className="font-headline text-3xl text-white mb-2">Heritage Meets Scale</h3>
                <p className="text-white/80 max-w-md font-body leading-relaxed text-sm">
                  Traditional Hyderabad bench tailoring fused with modern pattern engineering and bulk production capability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Collections ── */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-4xl md:text-5xl mb-4 text-on-surface">Featured Collections</h2>
              <p className="text-secondary font-body">
                Timeless silhouettes reimagined for the contemporary leader. Each piece is fully customizable — from fabric choice to fit precision.
              </p>
            </div>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 font-label font-bold text-primary hover:underline shrink-0"
            >
              View all
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {collections.map((item, i) => (
              <div key={i} className={`group ${item.offset ? 'mt-0 md:mt-10' : ''} ${item.offset2 ? 'mt-0 md:mt-20' : ''}`}>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6 bg-surface-container-low shadow-sm group-hover:shadow-xl transition-all">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute top-5 right-5">
                    <span className="bg-white/80 backdrop-blur-md px-4 py-1 rounded-full text-xs font-label font-bold uppercase tracking-wider text-on-surface">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-headline text-xl mb-1 text-on-surface">{item.title}</h4>
                  <p className="text-secondary font-label text-sm">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Band ── */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'groups', title: 'Bulk Label Manufacturing', desc: 'From 50 to 5,000 pieces — we handle corporate uniforms, retail apparel and branded clothing at scale.' },
              { icon: 'handshake', title: 'Bespoke Tailoring', desc: 'Individual custom fits with 42+ measurements. Wedding outfits, executive suits and ethnic wear crafted personally.' },
              { icon: 'local_shipping', title: 'Pan-India Delivery', desc: 'Serving clients across Hyderabad and across India. Quality craftsmanship delivered to your doorstep.' },
            ].map((s) => (
              <div key={s.title} className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/40 flex items-center justify-center text-primary mb-5">
                  <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{s.icon}</span>
                </div>
                <h3 className="font-headline text-xl mb-3 text-on-surface">{s.title}</h3>
                <p className="text-secondary text-sm font-body leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 container mx-auto px-6">
        <div className="cta-gradient rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden editorial-shadow text-center">
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="font-label text-xs uppercase tracking-[0.3em] text-on-primary/80 font-bold">
              Hyderabad · Since 1994
            </span>
            <h2 className="font-headline text-4xl md:text-6xl text-on-primary">
              Inquire for Your <br /><span className="italic">Custom Fit</span>
            </h2>
            <p className="text-on-primary/80 text-lg font-body max-w-xl mx-auto leading-relaxed">
              Whether you need one bespoke outfit or 1,000 branded uniforms — our Hyderabad atelier is ready. Request a consultation today.
            </p>
            <div className="pt-4">
              <Link
                to="/custom-fit"
                className="bg-white text-primary px-10 py-4 rounded-xl font-label font-bold shadow-2xl hover:bg-surface-container-low transition-colors inline-flex items-center gap-3"
              >
                Request Consultation
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </motion.div>
  )
}
