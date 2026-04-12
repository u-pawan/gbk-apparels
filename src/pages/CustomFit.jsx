import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import EditableText from '../components/EditableText'
import fm2 from '../assets/image/fm_2.png'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
}

const features = [
  {
    icon: 'accessibility_new',
    title: 'Silhouette Mapping',
    body: 'Our expert tailors analyse 42+ posture markers to ensure the drape is natural and effortless — whether for a single outfit or bulk corporate order.',
    bg: 'bg-surface-container-lowest',
  },
  {
    icon: 'texture',
    title: 'Material Physics',
    body: 'Visualise how specific fabric weights and blends will move on your body type before the first cut — from lightweight linens to heavy woollens.',
    bg: 'bg-surface-container-highest',
    imgOverlay: true,
  },
  {
    icon: 'architecture',
    title: 'The Custom Gauge',
    body: 'Fine-tune preferences for taper, break and ease. Whether it\'s a snug corporate blazer or a flowing ethnic kurta — precision at every point.',
    bg: 'bg-surface-container-lowest',
  },
]

const garmentTypes = [
  'Three-Piece Suit', 'Evening Wear', 'Sherwani / Ethnic', 'Casual Blazer',
  'Corporate Uniform', 'Wedding Outfit', 'Kurta / Kurti', 'Bulk Order',
]

const timelines = [
  'Within 2 Weeks (Expedited)',
  'Standard 3–4 Weeks',
  'Special Event / Wedding Date',
  'Bulk Order – Custom Timeline',
]

export default function CustomFit() {
  const formRef = useRef()
  const [selected, setSelected] = useState('Three-Piece Suit')
  const [timeline, setTimeline] = useState(timelines[1])
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    document.title = 'Custom Fit Experience | GBK Apparels — Label Manufacturer Hyderabad'
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', 'Get your perfect custom fit at GBK Apparels Hyderabad. Bespoke tailoring consultations, bulk clothing orders and precision fitting. Book your consultation today.')
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', 'https://gbkapparels.com/custom-fit')
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSending(true)
    setStatus(null)

    const SERVICE_ID = 'service_vzu7u8q'
    const TEMPLATE_ID = 'template_25jecs7'
    const PUBLIC_KEY = 'kBECWEXjOGXg0fC1U'

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setIsSending(false)
        setStatus('success')
        formRef.current.reset()
        setSelected('Three-Piece Suit')
        setTimeout(() => setStatus(null), 5000)
      })
      .catch(() => {
        setIsSending(false)
        setStatus('error')
      })
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="font-headline text-5xl md:text-7xl font-bold leading-[1.1] mb-8 text-on-surface tracking-tight">
              <EditableText contentKey="customfit.heroLine1" fallback="The Art of" tag="span" />
              {' '}<br />
              <EditableText contentKey="customfit.heroLine2" fallback="Precision Tailoring." tag="span" className="text-primary italic" />
            </h1>
            <EditableText
              contentKey="customfit.heroSubtitle"
              fallback="Beyond off-the-rack. GBK Apparels — Hyderabad's premier label manufacturer — delivers a custom fit experience where every stitch is mapped to your unique silhouette."
              tag="p"
              multiline
              className="text-xl text-secondary max-w-lg leading-relaxed mb-10 font-body"
            />
            <div className="flex items-center gap-10">
              <div className="flex flex-col">
                <EditableText contentKey="customfit.stat1Value" fallback="42+" tag="span" className="text-3xl md:text-4xl font-headline font-bold text-primary" />
                <EditableText contentKey="customfit.stat1Label" fallback="Measurements" tag="span" className="font-label text-xs uppercase tracking-widest text-outline" />
              </div>
              <div className="w-px h-12 bg-outline-variant/30" />
              <div className="flex flex-col">
                <EditableText contentKey="customfit.stat2Value" fallback="30+" tag="span" className="text-3xl md:text-4xl font-headline font-bold text-primary" />
                <EditableText contentKey="customfit.stat2Label" fallback="Years in Hyderabad" tag="span" className="font-label text-xs uppercase tracking-widest text-outline" />
              </div>
              <div className="w-px h-12 bg-outline-variant/30" />
              <div className="flex flex-col">
                <EditableText contentKey="customfit.stat3Value" fallback="5000+" tag="span" className="text-3xl md:text-4xl font-headline font-bold text-primary" />
                <EditableText contentKey="customfit.stat3Label" fallback="Labels Made" tag="span" className="font-label text-xs uppercase tracking-widest text-outline" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl shadow-on-surface/10 rotate-1 translate-x-2">
              <img src={fm2} alt="Custom fitting process at GBK Apparels Hyderabad" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-surface/60 backdrop-blur-xl p-7 rounded-xl shadow-xl border border-white/20 max-w-[260px]">
              <p className="italic text-on-surface-variant font-headline text-sm leading-relaxed">
                "The perfect fit isn't just about size; it's about how the fabric moves with your soul."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest" />
                <span className="font-label text-xs font-semibold tracking-wider">GBK MASTER TAILOR · HYDERABAD</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Three Pillars ── */}
      <section className="bg-surface-container-low py-20 mb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-on-surface">Your Virtual Measurement</h2>
            <p className="text-secondary font-body">Three pillars of the GBK Custom Fit experience — refined over 30 years in Hyderabad.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className={`group ${f.bg} p-9 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between ${i === 1 ? 'min-h-[420px] relative overflow-hidden' : ''}`}
              >
                <div>
                  <div className="w-13 h-13 bg-primary-fixed/30 flex items-center justify-center rounded-lg mb-7 w-14 h-14">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '28px' }}>{f.icon}</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold mb-4 text-on-surface">{f.title}</h3>
                  <p className="text-on-surface-variant font-body leading-relaxed text-sm">{f.body}</p>
                </div>
                <Link
                  to="#inquiry"
                  className="mt-8 text-primary font-label font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-sm"
                >
                  LEARN MORE
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Concierge Inquiry Form ── */}
      <section id="inquiry" className="max-w-5xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <span className="font-label text-sm font-bold tracking-[0.3em] text-primary uppercase mb-4 block">
            Begin the Journey · Hyderabad
          </span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6 text-on-surface">Concierge Inquiry</h2>
          <p className="text-secondary max-w-xl mx-auto font-body text-sm leading-relaxed">
            Fill in your details and our Master Tailor will reach out for a private consultation within 24 hours. Serving all of Hyderabad and across India.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl shadow-2xl shadow-on-surface/5 p-8 md:p-12 border border-outline-variant/10">
          <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Left column */}
            <div className="space-y-8">
              {/* Name */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your full name"
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition-all placeholder:text-outline-variant rounded-t-lg font-body"
                />
              </div>

              {/* Email */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition-all placeholder:text-outline-variant rounded-t-lg font-body"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">Phone / WhatsApp</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98xxxxxxxx"
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition-all placeholder:text-outline-variant rounded-t-lg font-body"
                />
              </div>

              {/* Garment type */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-3 block">Garment Type *</label>
                <input type="hidden" name="garment_type" value={selected} />
                <div className="grid grid-cols-2 gap-2">
                  {garmentTypes.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSelected(g)}
                      className={`py-2.5 px-3 border rounded-lg font-label text-xs font-semibold transition-all text-left ${
                        selected === g
                          ? 'border-primary text-primary bg-primary/5 shadow-sm'
                          : 'border-outline-variant/30 text-secondary hover:border-primary hover:text-primary'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-8">
              {/* City */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">City / Location</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Hyderabad, Telangana"
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition-all placeholder:text-outline-variant rounded-t-lg font-body"
                />
              </div>

              {/* Timeline */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">Preferred Timeline *</label>
                <select
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition-all rounded-t-lg font-body appearance-none text-on-surface"
                >
                  {timelines.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">Additional Notes</label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Share your preferences, occasion details, budget range or bulk quantity..."
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition-all placeholder:text-outline-variant rounded-t-lg font-body resize-none"
                />
              </div>

              {/* Status */}
              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <span className="material-symbols-outlined text-green-600 block mb-1" style={{ fontVariationSettings: "'FILL' 1", fontSize: '28px' }}>check_circle</span>
                  <p className="text-green-700 font-label font-semibold text-sm">Message sent! We'll reach out within 24 hours.</p>
                </div>
              )}
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                  <p className="text-red-600 font-label text-sm">Something went wrong. Please email us directly at <a href="mailto:gbkapparels@gmail.com" className="font-bold underline">gbkapparels@gmail.com</a></p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full cta-gradient text-on-primary py-4 rounded-xl font-label font-bold text-base shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <span className="material-symbols-outlined animate-spin" style={{ fontSize: '20px' }}>progress_activity</span>
                    Sending...
                  </>
                ) : (
                  <>
                    REQUEST CONSULTATION
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Direct contact */}
        <div className="mt-10 text-center">
          <p className="text-sm text-secondary font-body">
            Or reach us directly at{' '}
            <a href="mailto:gbkapparels@gmail.com" className="text-primary font-semibold hover:underline">
              gbkapparels@gmail.com
            </a>
            {' '}·{' '}
            <a
              href="https://share.google/3CugdNVGMTjkmF8pa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              Visit our Hyderabad atelier
            </a>
          </p>
        </div>
      </section>

    </motion.div>
  )
}
