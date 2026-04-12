import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'
import aboutImg   from '../assets/image/about.png'
import meetingImg from '../assets/image/Meeting.png'
import fm2        from '../assets/image/fm_2.png'
import fm3        from '../assets/image/fm_3.png'
import ethnicM2   from '../assets/image/ethinic_m2.png'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
}

const PHASES = [
  { phase: 'Phase I',   title: 'The Blueprint', body: 'Every pattern is drafted from scratch, reflecting the unique architecture of your body. No templates, no compromises — only Hyderabad craftsmanship.', img: fm2,    alt: 'Tailor drafting pattern — GBK Apparels Hyderabad' },
  { phase: 'Phase II',  title: 'The Canvas',    body: 'Floating hand-padded canvases ensure the garment moves with you and molds to your form. Traditional technique meets modern precision.',              img: aboutImg, alt: 'Premium fabric selection — GBK Apparels Hyderabad' },
  { phase: 'Phase III', title: 'The Precision', body: 'Final refinements during fittings ensure a silhouette that is as comfortable as it is commanding — every single time.',                            img: fm3,    alt: 'Final fitting session — GBK Apparels Hyderabad' },
]

export default function OurStory() {
  useEffect(() => {
    document.title = 'Our Story | GBK Apparels — Label Manufacturer Hyderabad Since 1994'
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', "Discover the GBK Apparels story — Hyderabad's premier label manufacturer since 1994. 30+ years of handcrafted ethnic wear, formal suits and bespoke tailoring.")
    document.querySelector('link[rel="canonical"]')
      ?.setAttribute('href', 'https://gbkapparels.com/our-story')
  }, [])

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6 z-10">
            <span className="font-label text-primary uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Est. 1994 · Hyderabad</span>
            <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-tight tracking-tight mb-8">
              <EditableText contentKey="story.heroLine1" fallback="The Thread of" tag="span" />
              {' '}<br />
              <EditableText contentKey="story.heroLine2" fallback="Tradition." tag="span" className="italic text-primary" />
            </h1>
            <EditableText
              contentKey="story.heroSubtitle"
              fallback="Every masterpiece begins with a single measurement. At GBK Apparels, we don't just stitch fabric — we sculpt identity through the timeless art of bespoke tailoring."
              tag="p"
              multiline
              className="font-body text-xl text-secondary max-w-lg leading-relaxed"
            />
          </div>
          <div className="md:col-span-6 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
              <EditableImage contentKey="story.heroImage" defaultSrc={aboutImg} alt="Master tailor at GBK Apparels Hyderabad" className="w-full h-full object-cover" storagePath="content/story" />
            </div>
            <div className="absolute -bottom-10 -left-10 hidden md:block w-56 h-72 rounded-xl overflow-hidden shadow-2xl border-8 border-white">
              <EditableImage contentKey="story.heroImage2" defaultSrc={ethnicM2} alt="Ethnic wear craftsmanship GBK Apparels" className="w-full h-full object-cover" storagePath="content/story" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Fabric Section ── */}
      <section className="bg-surface-container-low py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 order-2 md:order-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="rounded-xl w-full aspect-square overflow-hidden shadow-lg"><EditableImage contentKey="story.fabric1" defaultSrc={fm2} alt="Fabric selection Hyderabad" className="w-full h-full object-cover" storagePath="content/story" /></div>
                  <div className="rounded-xl w-full aspect-[3/4] overflow-hidden shadow-lg"><EditableImage contentKey="story.fabric2" defaultSrc={meetingImg} alt="Corporate clothing Hyderabad" className="w-full h-full object-cover" storagePath="content/story" /></div>
                </div>
                <div className="space-y-4">
                  <div className="rounded-xl w-full aspect-[4/5] overflow-hidden shadow-lg"><EditableImage contentKey="story.fabric3" defaultSrc={fm3} alt="Custom tailoring Hyderabad" className="w-full h-full object-cover" storagePath="content/story" /></div>
                  <div className="bg-primary p-7 rounded-xl text-on-primary">
                    <span className="material-symbols-outlined text-3xl mb-4 block" style={{ fontSize: '32px' }}>diamond</span>
                    <h4 className="font-headline text-xl mb-2">Uncompromising Quality</h4>
                    <p className="font-body opacity-80 text-sm">Sourced from India's finest textile heritage.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <EditableText contentKey="story.fabricTitle" fallback="The Alchemy of Curated Fabrics" tag="h2" className="font-headline text-4xl md:text-5xl text-on-surface mb-8" />
              <div className="glass-card p-9 rounded-2xl relative">
                <div className="absolute -top-4 -left-4 w-11 h-11 bg-primary rounded-full flex items-center justify-center text-white font-headline italic text-lg">01</div>
                <EditableText contentKey="story.fabricBody1" fallback="We believe that fabric is the canvas upon which identity is written. Our journey begins at India's heritage textile districts — selecting only the finest Banarasi silks, Hyderabadi brocades and artisan-woven cloth." tag="p" multiline className="font-body text-lg text-on-surface-variant leading-relaxed mb-5" />
                <EditableText contentKey="story.fabricBody2" fallback="Whether it's the weight of a fine flannel or the ethereal breathability of handloom cotton, every selection is made with the wearer's narrative in mind." tag="p" multiline className="font-body text-lg text-on-surface-variant leading-relaxed" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4">Handcrafted by Masters</h2>
            <div className="w-20 h-1 bg-primary-container mx-auto rounded-full" />
            <p className="text-secondary font-body mt-4 max-w-xl mx-auto">Three phases of precision — refined over 30 years in Hyderabad's tailoring ateliers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PHASES.map((p, i) => (
              <div key={i} className={`group ${i === 1 ? 'md:pt-16' : ''}`}>
                <div className="relative mb-8 overflow-hidden rounded-2xl aspect-square">
                  <img src={p.img} alt={p.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <span className="font-label text-xs uppercase tracking-widest opacity-80">{p.phase}</span>
                    <h3 className="font-headline text-2xl">{p.title}</h3>
                  </div>
                </div>
                <p className="font-body text-secondary leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Heritage ── */}
      <section className="relative min-h-[60vh] flex items-center py-20">
        <div className="absolute inset-0 z-0">
          <EditableImage contentKey="story.heroBg" defaultSrc={meetingImg} alt="GBK Apparels Hyderabad atelier" className="w-full h-full object-cover brightness-50" storagePath="content/story" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-7 lg:col-span-6">
              <div className="glass-card p-10 md:p-16 rounded-3xl">
                <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-7">A Legacy Reimagined</h2>
                <p className="font-body text-lg text-on-surface-variant leading-relaxed mb-8">GBK Apparels was founded on a simple conviction: modern fashion had lost its soul to the machine. We returned to the roots — the personal touch of a master craftsman who knows your name, your style and your silhouette.</p>
                <div className="space-y-5">
                  {[
                    { icon: 'history_edu',     title: '30 Years of Excellence', sub: 'Refining our craft through generations of discerning clients.' },
                    { icon: 'person_pin_circle',title: 'Truly Personalised',     sub: 'No two garments are identical, just like our clients — from Hyderabad to across India.' },
                    { icon: 'groups',          title: 'Scale Without Compromise',sub: 'Bulk corporate orders handled with the same precision as individual bespoke pieces.' },
                  ].map(item => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="bg-primary/10 p-2.5 rounded-lg text-primary">
                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-label font-bold text-on-surface text-sm">{item.title}</h4>
                        <p className="text-secondary text-sm font-body">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/custom-fit" className="mt-10 bg-primary text-white px-8 py-3.5 rounded-xl font-label font-bold inline-flex items-center gap-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                  Begin Your Fitting
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_right_alt</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quote ── */}
      <section className="py-24 bg-surface-container-low text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative">
          <span className="font-headline text-on-surface/10 absolute -top-10 left-1/2 -translate-x-1/2 select-none pointer-events-none" style={{ fontSize: '8rem', lineHeight: 1 }}>"</span>
          <EditableText
            contentKey="story.quote"
            fallback='"Dress is a piece of art that covers the body. It should be as unique as the soul it protects."'
            tag="p"
            multiline
            className="font-headline text-2xl md:text-4xl text-on-surface leading-snug italic relative z-10"
          />
          <p className="mt-8 font-label text-primary uppercase tracking-[0.4em] font-bold text-xs">The GBK Philosophy · Hyderabad</p>
        </div>
      </section>

    </motion.div>
  )
}
