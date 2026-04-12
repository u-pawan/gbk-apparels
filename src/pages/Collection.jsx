import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ethnicM1 from '../assets/image/Ethinic_m1.png'
import ethnicM2 from '../assets/image/ethinic_m2.png'
import ethnicW1 from '../assets/image/ethinc_W1.png'
import ethnicW2 from '../assets/image/ethinic_w2.png'
import denim from '../assets/image/denim.png'
import festive from '../assets/image/festive.png'
import floral from '../assets/image/floral.png'
import fm1 from '../assets/image/fm_1.png'
import fm2 from '../assets/image/fm_2.png'
import fm3 from '../assets/image/fm_3.png'
import meetingImg from '../assets/image/Meeting.png'
import playtime from '../assets/image/playtime.png'
import sunset from '../assets/image/sunset.png'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
}

const formalItems = [
  { img: fm1, alt: 'Executive formal wear — GBK Apparels Hyderabad', title: 'The Executive Blazer', sub: 'Premium Suiting Fabric' },
  { img: fm2, alt: 'Heritage formal suit — GBK Apparels Hyderabad', title: 'Heritage Suit', sub: 'Wool-Blend Twill' },
  { img: fm3, alt: 'Tailored formal wear — GBK Apparels Hyderabad', title: 'Corporate Uniform', sub: 'Bulk Orders Available' },
  { img: meetingImg, alt: 'Meeting attire — GBK Apparels Hyderabad', title: 'Meeting Attire', sub: 'Smart Casual Range' },
]

const ethnicItems = [
  { img: ethnicM1, alt: 'Ethnic mens sherwani — GBK Apparels Hyderabad', title: 'Heritage Sherwani', sub: 'Banarasi Silk Blend', badge: 'Popular' },
  { img: ethnicW1, alt: 'Ethnic womens wear — GBK Apparels Hyderabad', title: 'Ethnic Elegance', sub: 'Handloom Cotton', badge: 'New' },
  { img: ethnicM2, alt: 'Traditional kurta — GBK Apparels Hyderabad', title: 'Classic Kurta', sub: 'Fine Chanderi' },
  { img: ethnicW2, alt: 'Womens ethnic collection — GBK Apparels Hyderabad', title: 'Artisan Kurti', sub: 'Block Print Cotton' },
]

const casualItems = [
  { img: playtime, alt: 'Casual collection — GBK Apparels Hyderabad', title: 'The Breeze Collection', sub: 'Sustainable Linen', offset: 'mt-8' },
  { img: denim, alt: 'Denim collection — GBK Apparels Hyderabad', title: 'Denim Edit', sub: 'Stretch Denim' },
  { img: floral, alt: 'Floral prints — GBK Apparels Hyderabad', title: 'Floral Prints', sub: 'Digital Print Cotton', offset: 'mt-12' },
  { img: sunset, alt: 'Casual lifestyle — GBK Apparels Hyderabad', title: 'Sunset Leisurewear', sub: 'Merino Blend', offset: 'mt-4' },
  { img: festive, alt: 'Festive wear — GBK Apparels Hyderabad', title: 'Festive Collection', sub: 'Zari Embroidery' },
]

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    document.title = 'Collection | GBK Apparels — Label Manufacturer Hyderabad'
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', 'Explore GBK Apparels\' curated collections — formal suits, ethnic wear, casual clothing and festive outfits. Top label manufacturer in Hyderabad, Telangana.')
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', 'https://gbkapparels.com/collection')
  }, [])

  const filters = ['All', 'Formal', 'Ethnic', 'Casual & Festive']

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">

      {/* ── Hero ── */}
      <header className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative">
        <div className="relative z-10">
          <span className="font-label text-primary font-semibold tracking-widest text-xs uppercase mb-4 block">
            The 2024 Gallery · Hyderabad
          </span>
          <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-none mb-6">
            Curated<br />
            <span className="italic text-primary">Masterpieces</span>
          </h1>
          <p className="font-body text-secondary max-w-xl text-lg leading-relaxed">
            Explore our seasonal lines, where Hyderabad's traditional craftsmanship meets avant-garde tailoring. Each piece is customizable to your exact preferences — from a single outfit to bulk label orders.
          </p>
        </div>
        <div className="absolute -top-10 -right-10 w-80 h-80 bg-surface-container-high rounded-full blur-3xl opacity-50 -z-10" />
      </header>

      {/* ── Filter tabs ── */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full font-label text-sm font-medium transition-all ${
                activeFilter === f
                  ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                  : 'bg-surface-container text-secondary hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── Formal Suite (Horizontal Scroll) ── */}
      {(activeFilter === 'All' || activeFilter === 'Formal') && (
        <section className="mb-24">
          <div className="max-w-7xl mx-auto px-6 mb-8 flex justify-between items-end">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl text-on-surface mb-2">The Formal Suite</h2>
              <p className="font-body text-secondary text-sm">Precision tailored for the modern professional. Bulk corporate orders welcome.</p>
            </div>
          </div>
          <div className="flex overflow-x-auto no-scrollbar gap-6 px-6 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] snap-x snap-mandatory pb-4">
            {formalItems.map((item, i) => (
              <div key={i} className="flex-none w-[280px] md:w-[380px] snap-start group">
                <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-xl transition-all relative overflow-hidden">
                  <div className="relative h-[380px] overflow-hidden rounded-lg mb-5 bg-surface-container">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-headline text-xl text-on-surface mb-1">{item.title}</h3>
                  <div className="flex justify-between items-center">
                    <span className="font-label text-sm text-secondary">{item.sub}</span>
                    <Link to="/custom-fit" className="font-label text-xs font-bold text-primary hover:underline">
                      Inquire →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Ethnic Anthology (Bento) ── */}
      {(activeFilter === 'All' || activeFilter === 'Ethnic') && (
        <section className="bg-surface-container-low py-20 mb-8">
          <div className="max-w-7xl mx-auto px-6 mb-12">
            <span className="font-label text-primary font-semibold tracking-widest text-xs uppercase mb-4 block">
              Tradition Reimagined
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface">The Ethnic Anthology</h2>
            <p className="text-secondary font-body mt-2 max-w-xl">Hyderabad's rich textile tradition — Banarasi silk, Pochampally ikat and handloom — reimagined for the modern wardrobe.</p>
          </div>
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Feature card */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-2xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center shadow-sm hover:shadow-xl transition-all">
              <div className="md:w-1/2 relative">
                <div className="w-full aspect-[4/5] bg-surface-container rounded-xl overflow-hidden">
                  <img src={ethnicM1} alt="Sherwani collection Hyderabad GBK Apparels" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-5 -left-5 w-28 h-28 bg-primary-container rounded-full flex items-center justify-center text-on-primary font-headline italic text-lg shadow-2xl">
                  Luxe
                </div>
              </div>
              <div className="md:w-1/2">
                <h3 className="font-headline text-3xl text-on-surface mb-4">The Regal Sherwani</h3>
                <p className="font-body text-secondary mb-6 leading-relaxed text-sm">
                  Hand-woven gold threads meet contemporary silhouettes. Our signature Sherwani line is built for those who lead with grace — available for weddings, functions and bulk bridal party orders.
                </p>
                <div className="space-y-3 mb-7">
                  {['200+ hours of hand embroidery per piece', 'Banarasi Silk lining & zari work', 'Custom colour and embroidery options'].map((f) => (
                    <div key={f} className="flex items-center text-sm font-label text-on-surface gap-2">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                      {f}
                    </div>
                  ))}
                </div>
                <Link to="/custom-fit" className="inline-flex items-center gap-2 font-label font-bold text-primary hover:underline">
                  Explore Details
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_right_alt</span>
                </Link>
              </div>
            </div>

            {/* Side card */}
            <div className="md:col-span-4 bg-primary text-on-primary rounded-2xl p-8 flex flex-col justify-between shadow-2xl">
              <div>
                <h3 className="font-headline text-2xl mb-4">Craftsman's Choice</h3>
                <p className="font-body opacity-80 leading-relaxed text-sm">
                  Custom woven fabrics curated specifically for your body type and occasion. Experience the perfect drape.
                </p>
              </div>
              <div className="mt-8">
                <img
                  src={ethnicW1}
                  alt="Ethnic womens wear Hyderabad"
                  className="w-full aspect-square object-cover rounded-xl mb-5 shadow-2xl"
                />
                <Link
                  to="/custom-fit"
                  className="w-full bg-on-primary text-primary py-3.5 rounded-xl font-label font-bold text-center block hover:bg-primary-fixed transition-colors"
                >
                  Book Measurement
                </Link>
              </div>
            </div>

            {/* Grid of 2 more ethnic items */}
            {[{ img: ethnicM2, alt: 'Traditional kurta', title: 'Classic Kurta', sub: 'Fine Chanderi' }, { img: ethnicW2, alt: 'Womens ethnic wear', title: 'Artisan Kurti', sub: 'Block Print' }].map((item, i) => (
              <div key={i} className="md:col-span-6 group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img src={item.img} alt={item.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 flex justify-between items-center">
                  <div>
                    <h4 className="font-headline text-lg text-on-surface">{item.title}</h4>
                    <p className="font-label text-sm text-secondary">{item.sub}</p>
                  </div>
                  <Link to="/custom-fit" className="font-label text-sm font-bold text-primary hover:underline">Inquire →</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Casual & Festive (Float Grid) ── */}
      {(activeFilter === 'All' || activeFilter === 'Casual & Festive') && (
        <section className="max-w-7xl mx-auto px-6 py-20 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4">Casual & Festive</h2>
              <p className="font-body text-secondary">
                Effortless elegance for every occasion — from everyday linen to festive embroidery. Made in Hyderabad with love.
              </p>
            </div>
            <Link
              to="/custom-fit"
              className="px-7 py-3.5 border border-outline text-primary font-label font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all shrink-0"
            >
              Request Custom Order
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {casualItems.map((item, i) => (
              <div key={i} className={`relative group ${item.offset || ''}`}>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-surface-container transition-all group-hover:-translate-y-3">
                  <img src={item.img} alt={item.alt} className="w-full h-full object-cover" />
                </div>
                <div className="pt-4">
                  <h4 className="font-headline text-sm md:text-base text-on-surface">{item.title}</h4>
                  <p className="font-label text-xs text-secondary">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Newsletter / Custom CTA ── */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <div className="bg-surface-container-highest rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-headline text-3xl md:text-4xl text-on-surface mb-4">Experience the Fit</h2>
            <p className="font-body text-secondary mb-8 max-w-lg mx-auto text-sm leading-relaxed">
              Get early access to new collections and personalized tailoring consultations. Join Hyderabad's most discerning dressers.
            </p>
            <Link
              to="/custom-fit"
              className="cta-gradient text-on-primary px-10 py-4 rounded-xl font-label font-bold shadow-xl shadow-primary/20 inline-flex items-center gap-3 hover:scale-105 transition-transform"
            >
              Request Consultation
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
            </Link>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-50%] left-[-20%] w-full h-[200%] bg-gradient-to-tr from-primary to-transparent rotate-12" />
          </div>
        </div>
      </section>

    </motion.div>
  )
}
