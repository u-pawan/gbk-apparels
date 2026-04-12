import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import EditableText from '../components/EditableText'
import ProductModal from '../components/ProductModal'
import { useContent } from '../contexts/ContentContext'

// Local fallback images
import ethnicM1 from '../assets/image/Ethinic_m1.png'
import ethnicM2 from '../assets/image/ethinic_m2.png'
import ethnicW1 from '../assets/image/ethinc_W1.png'
import ethnicW2 from '../assets/image/ethinic_w2.png'
import denim     from '../assets/image/denim.png'
import festive   from '../assets/image/festive.png'
import floral    from '../assets/image/floral.png'
import fm1       from '../assets/image/fm_1.png'
import fm2       from '../assets/image/fm_2.png'
import fm3       from '../assets/image/fm_3.png'
import meetingImg from '../assets/image/Meeting.png'
import playtime  from '../assets/image/playtime.png'
import sunset    from '../assets/image/sunset.png'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
}

// ── Static fallbacks shown when Firestore has no products yet ──
const FALLBACK = {
  formal: [
    { id: 'f1', title: 'The Executive Blazer', subtitle: 'Premium Suiting Fabric',  badge: 'Signature', imageUrl: fm1 },
    { id: 'f2', title: 'Heritage Suit',          subtitle: 'Wool-Blend Twill',        badge: '',          imageUrl: fm2 },
    { id: 'f3', title: 'Corporate Uniform',      subtitle: 'Bulk Orders Available',   badge: '',          imageUrl: fm3 },
    { id: 'f4', title: 'Meeting Attire',          subtitle: 'Smart Casual Range',      badge: '',          imageUrl: meetingImg },
  ],
  ethnic: [
    { id: 'e1', title: 'Heritage Sherwani',  subtitle: 'Banarasi Silk Blend',  badge: 'Popular', imageUrl: ethnicM1 },
    { id: 'e2', title: 'Ethnic Elegance',    subtitle: 'Handloom Cotton',      badge: 'New',     imageUrl: ethnicW1 },
    { id: 'e3', title: 'Classic Kurta',      subtitle: 'Fine Chanderi',        badge: '',        imageUrl: ethnicM2 },
    { id: 'e4', title: 'Artisan Kurti',      subtitle: 'Block Print Cotton',   badge: '',        imageUrl: ethnicW2 },
  ],
  casual: [
    { id: 'c1', title: 'The Breeze Collection', subtitle: 'Sustainable Linen',   badge: '',   imageUrl: playtime, offset: 'mt-8' },
    { id: 'c2', title: 'Denim Edit',             subtitle: 'Stretch Denim',       badge: '',   imageUrl: denim },
    { id: 'c3', title: 'Floral Prints',          subtitle: 'Digital Print Cotton',badge: '',   imageUrl: floral,  offset: 'mt-12' },
    { id: 'c4', title: 'Sunset Leisurewear',     subtitle: 'Merino Blend',        badge: '',   imageUrl: sunset,  offset: 'mt-4' },
    { id: 'c5', title: 'Festive Collection',     subtitle: 'Zari Embroidery',     badge: 'Festive', imageUrl: festive },
  ],
}

// ── Card component (used in all three sections) ──
function ProductCard({ product, layout = 'grid', onEdit, onDelete, editMode }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  const handleDelete = () => {
    if (confirmDelete) { onDelete(product.id); setConfirmDelete(false) }
    else { setConfirmDelete(true); setTimeout(() => setConfirmDelete(false), 3000) }
  }

  const cardInner = (
    <>
      <img
        src={product.imageUrl}
        alt={`${product.title} — GBK Apparels Hyderabad`}
        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
      />
      {product.badge && (
        <div className="absolute top-4 right-4">
          <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-label font-bold uppercase tracking-wider text-on-surface">
            {product.badge}
          </span>
        </div>
      )}
      {/* Edit mode overlays */}
      {editMode && (
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end justify-end p-3 gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(product) }}
            className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-primary p-2 rounded-lg shadow-lg hover:bg-primary-fixed"
            title="Edit product"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>edit</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleDelete() }}
            className={`opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg shadow-lg ${confirmDelete ? 'bg-red-500 text-white' : 'bg-white text-red-500'}`}
            title={confirmDelete ? 'Click again to confirm delete' : 'Delete product'}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{confirmDelete ? 'warning' : 'delete'}</span>
          </button>
        </div>
      )}
    </>
  )

  if (layout === 'scroll') {
    return (
      <div className="flex-none w-[280px] md:w-[360px] snap-start group">
        <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-xl transition-all">
          <div className="relative h-[360px] overflow-hidden rounded-lg mb-5 bg-surface-container">
            {cardInner}
          </div>
          <h3 className="font-headline text-lg text-on-surface mb-1">{product.title}</h3>
          <div className="flex justify-between items-center">
            <span className="font-label text-sm text-secondary">{product.subtitle}</span>
            <Link to="/custom-fit" className="font-label text-xs font-bold text-primary hover:underline">Inquire →</Link>
          </div>
        </div>
      </div>
    )
  }

  if (layout === 'float') {
    return (
      <div className={`relative group ${product.offset || ''}`}>
        <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-surface-container transition-all group-hover:-translate-y-3 relative">
          {cardInner}
        </div>
        <div className="pt-4">
          <h4 className="font-headline text-sm md:text-base text-on-surface">{product.title}</h4>
          <p className="font-label text-xs text-secondary">{product.subtitle}</p>
        </div>
      </div>
    )
  }

  // default: grid card
  return (
    <div className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
      <div className="relative h-56 overflow-hidden">
        {cardInner}
      </div>
      <div className="p-5 flex justify-between items-center">
        <div>
          <h4 className="font-headline text-base text-on-surface">{product.title}</h4>
          <p className="font-label text-sm text-secondary">{product.subtitle}</p>
        </div>
        <Link to="/custom-fit" className="font-label text-sm font-bold text-primary hover:underline shrink-0">Inquire →</Link>
      </div>
    </div>
  )
}

// ── Add Product Button ──
function AddButton({ onClick, label = 'Add Product' }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-5 py-2.5 border-2 border-dashed border-primary/40 text-primary rounded-xl font-label font-bold text-sm hover:border-primary hover:bg-primary/5 transition-all"
    >
      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
      {label}
    </button>
  )
}

export default function Collection() {
  const { products, deleteProduct, editMode } = useContent()
  const [activeFilter, setActiveFilter]   = useState('All')
  const [modal, setModal] = useState(null) // null | { mode: 'add'|'edit', product?, section? }

  useEffect(() => {
    document.title = 'Collection | GBK Apparels — Label Manufacturer Hyderabad'
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', "Explore GBK Apparels' collections — formal suits, ethnic wear, casual clothing and festive outfits. Top label manufacturer in Hyderabad, Telangana.")
    document.querySelector('link[rel="canonical"]')
      ?.setAttribute('href', 'https://gbkapparels.com/collection')
  }, [])

  // Split Firestore products by section; fall back to static if none
  const firebaseFormal  = products.filter(p => p.section === 'formal')
  const firebaseEthnic  = products.filter(p => p.section === 'ethnic')
  const firebaseCasual  = products.filter(p => p.section === 'casual')

  const formalItems = firebaseFormal.length  ? firebaseFormal  : FALLBACK.formal
  const ethnicItems = firebaseEthnic.length  ? firebaseEthnic  : FALLBACK.ethnic
  const casualItems = firebaseCasual.length  ? firebaseCasual  : FALLBACK.casual

  const handleDelete = async (id) => {
    // Only real Firestore products can be deleted (fallback IDs start with f/e/c)
    if (['f','e','c'].some(p => id.startsWith(p)) && id.length === 2) return
    await deleteProduct(id)
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">

      {/* ── Hero ── */}
      <header className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative">
        <div className="relative z-10">
          <span className="font-label text-primary font-semibold tracking-widest text-xs uppercase mb-4 block">The 2024 Gallery · Hyderabad</span>
          <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-none mb-6">
            <EditableText contentKey="collection.heroLine1" fallback="Curated" tag="span" />
            <br />
            <EditableText contentKey="collection.heroLine2" fallback="Masterpieces" tag="span" className="italic text-primary" />
          </h1>
          <EditableText
            contentKey="collection.heroSubtitle"
            fallback="Explore our seasonal lines, where Hyderabad's traditional craftsmanship meets avant-garde tailoring. Each piece is customizable to your exact preferences."
            tag="p"
            multiline
            className="font-body text-secondary max-w-xl text-lg leading-relaxed"
          />
        </div>
        <div className="absolute -top-10 -right-10 w-80 h-80 bg-surface-container-high rounded-full blur-3xl opacity-50 -z-10" />
      </header>

      {/* ── Filters ── */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-wrap gap-3">
        {['All', 'Formal', 'Ethnic', 'Casual & Festive'].map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-5 py-2 rounded-full font-label text-sm font-medium transition-all ${activeFilter === f ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'bg-surface-container text-secondary hover:bg-surface-container-high hover:text-on-surface'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ═══════════════ FORMAL SUITE ═══════════════ */}
      {(activeFilter === 'All' || activeFilter === 'Formal') && (
        <section className="mb-20">
          <div className="max-w-7xl mx-auto px-6 mb-8 flex justify-between items-end flex-wrap gap-4">
            <div>
              <EditableText contentKey="collection.formalTitle"    fallback="The Formal Suite"  tag="h2" className="font-headline text-3xl md:text-4xl text-on-surface mb-2" />
              <EditableText contentKey="collection.formalSubtitle" fallback="Precision tailored for the modern professional. Bulk corporate orders welcome." tag="p" multiline className="font-body text-secondary text-sm" />
            </div>
            {editMode && <AddButton onClick={() => setModal({ mode: 'add', section: 'formal' })} />}
          </div>
          <div className="flex overflow-x-auto no-scrollbar gap-6 px-6 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] snap-x snap-mandatory pb-4">
            {formalItems.map(p => (
              <ProductCard
                key={p.id} product={p} layout="scroll"
                editMode={editMode}
                onEdit={(prod) => setModal({ mode: 'edit', product: prod })}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════ ETHNIC ANTHOLOGY ═══════════════ */}
      {(activeFilter === 'All' || activeFilter === 'Ethnic') && (
        <section className="bg-surface-container-low py-20 mb-8">
          <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end flex-wrap gap-4">
            <div>
              <span className="font-label text-primary font-semibold tracking-widest text-xs uppercase mb-3 block">Tradition Reimagined</span>
              <EditableText contentKey="collection.ethnicTitle" fallback="The Ethnic Anthology" tag="h2" className="font-headline text-4xl md:text-5xl text-on-surface" />
              <p className="text-secondary font-body mt-2 max-w-xl text-sm">Hyderabad's rich textile tradition — Banarasi silk, Pochampally ikat and handloom — reimagined for the modern wardrobe.</p>
            </div>
            {editMode && <AddButton onClick={() => setModal({ mode: 'add', section: 'ethnic' })} />}
          </div>
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Feature card (first ethnic item) */}
            {ethnicItems[0] && (
              <div className="md:col-span-8 bg-surface-container-lowest rounded-2xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center shadow-sm hover:shadow-xl transition-all group">
                <div className="md:w-1/2 relative">
                  <div className="w-full aspect-[4/5] bg-surface-container rounded-xl overflow-hidden relative">
                    <img src={ethnicItems[0].imageUrl} alt={ethnicItems[0].title} className="w-full h-full object-cover" />
                    {editMode && (
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end justify-end p-3 gap-2">
                        <button onClick={() => setModal({ mode: 'edit', product: ethnicItems[0] })} className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-primary p-2 rounded-lg shadow-lg">
                          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>edit</span>
                        </button>
                        <button onClick={() => handleDelete(ethnicItems[0].id)} className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-red-500 p-2 rounded-lg shadow-lg">
                          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-primary-container rounded-full flex items-center justify-center text-on-primary font-headline italic text-lg shadow-2xl">Luxe</div>
                </div>
                <div className="md:w-1/2">
                  <h3 className="font-headline text-3xl text-on-surface mb-4">{ethnicItems[0].title}</h3>
                  <p className="font-body text-secondary mb-6 leading-relaxed text-sm">Hand-woven gold threads meet contemporary silhouettes. Available for weddings, functions and bulk bridal party orders.</p>
                  <div className="space-y-3 mb-7">
                    {['200+ hours of hand embroidery per piece', 'Banarasi Silk lining & zari work', 'Custom colour and embroidery options'].map(f => (
                      <div key={f} className="flex items-center text-sm font-label text-on-surface gap-2">
                        <span className="material-symbols-outlined text-primary" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link to="/custom-fit" className="inline-flex items-center gap-2 font-label font-bold text-primary hover:underline">
                    Explore Details <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_right_alt</span>
                  </Link>
                </div>
              </div>
            )}

            {/* Side craft card */}
            <div className="md:col-span-4 bg-primary text-on-primary rounded-2xl p-8 flex flex-col justify-between shadow-2xl">
              <div>
                <h3 className="font-headline text-2xl mb-4">Craftsman's Choice</h3>
                <p className="font-body opacity-80 leading-relaxed text-sm">Custom woven fabrics curated for your body type and occasion.</p>
              </div>
              <div className="mt-8">
                {ethnicItems[1] && <img src={ethnicItems[1].imageUrl} alt={ethnicItems[1].title} className="w-full aspect-square object-cover rounded-xl mb-5 shadow-2xl" />}
                <Link to="/custom-fit" className="w-full bg-on-primary text-primary py-3.5 rounded-xl font-label font-bold text-center block hover:bg-primary-fixed transition-colors">Book Measurement</Link>
              </div>
            </div>

            {/* Remaining ethnic items */}
            {ethnicItems.slice(2).map(p => (
              <div key={p.id} className="md:col-span-6">
                <ProductCard product={p} layout="grid" editMode={editMode} onEdit={(prod) => setModal({ mode: 'edit', product: prod })} onDelete={handleDelete} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════ CASUAL & FESTIVE ═══════════════ */}
      {(activeFilter === 'All' || activeFilter === 'Casual & Festive') && (
        <section className="max-w-7xl mx-auto px-6 py-20 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 gap-4 flex-wrap">
            <div className="max-w-xl">
              <EditableText contentKey="collection.casualTitle" fallback="Casual & Festive" tag="h2" className="font-headline text-4xl md:text-5xl text-on-surface mb-4" />
              <p className="font-body text-secondary">Effortless elegance for every occasion — from everyday linen to festive embroidery. Made in Hyderabad with love.</p>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              {editMode && <AddButton onClick={() => setModal({ mode: 'add', section: 'casual' })} />}
              <Link to="/custom-fit" className="px-7 py-3.5 border border-outline text-primary font-label font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all">
                Request Custom Order
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {casualItems.map(p => (
              <ProductCard key={p.id} product={p} layout="float" editMode={editMode} onEdit={(prod) => setModal({ mode: 'edit', product: prod })} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <div className="bg-surface-container-highest rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-headline text-3xl md:text-4xl text-on-surface mb-4">Experience the Fit</h2>
            <p className="font-body text-secondary mb-8 max-w-lg mx-auto text-sm leading-relaxed">Get early access to new collections and personalised tailoring consultations. Join Hyderabad's most discerning dressers.</p>
            <Link to="/custom-fit" className="cta-gradient text-on-primary px-10 py-4 rounded-xl font-label font-bold shadow-xl shadow-primary/20 inline-flex items-center gap-3 hover:scale-105 transition-transform">
              Request Consultation <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
            </Link>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-50%] left-[-20%] w-full h-[200%] bg-gradient-to-tr from-primary to-transparent rotate-12" />
          </div>
        </div>
      </section>

      {/* ── Product Modal ── */}
      {modal && (
        <ProductModal
          product={modal.product ?? null}
          defaultSection={modal.section ?? 'formal'}
          onClose={() => setModal(null)}
        />
      )}

    </motion.div>
  )
}
