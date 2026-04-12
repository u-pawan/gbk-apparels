import { useState, useRef } from 'react'
import { useContent } from '../contexts/ContentContext'

const SECTIONS = ['formal', 'ethnic', 'casual']
const BADGES   = ['', 'New', 'Popular', 'Signature', 'Limited', 'Festive']

/**
 * Modal for adding or editing a product card.
 * Pass `product` to edit an existing one, or omit for add mode.
 */
export default function ProductModal({ onClose, product = null, defaultSection = 'formal' }) {
  const { addProduct, updateProduct, uploadImage } = useContent()

  const [title,    setTitle]    = useState(product?.title    ?? '')
  const [subtitle, setSubtitle] = useState(product?.subtitle ?? '')
  const [badge,    setBadge]    = useState(product?.badge    ?? '')
  const [section,  setSection]  = useState(product?.section  ?? defaultSection)
  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? '')
  const [saving,   setSaving]   = useState(false)
  const [uploading,setUploading]= useState(false)
  const fileRef = useRef()

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadImage(file, `products/${Date.now()}_${file.name}`)
      setImageUrl(url)
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async () => {
    if (!title.trim()) return
    setSaving(true)
    try {
      const data = { title: title.trim(), subtitle: subtitle.trim(), badge, section, imageUrl }
      if (product) {
        await updateProduct(product.id, data)
      } else {
        await addProduct(data)
      }
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-surface-container-lowest rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-7 py-5 border-b border-outline-variant/20">
          <div>
            <h2 className="font-headline text-xl text-on-surface">
              {product ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-secondary font-label text-xs mt-0.5">
              Changes are saved instantly to the live site
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-secondary hover:text-on-surface transition p-1 rounded-lg hover:bg-surface-container"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-7 space-y-5">
          {/* Image upload */}
          <div>
            <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">
              Product Image
            </label>
            <div
              onClick={() => fileRef.current.click()}
              className="relative w-full h-48 rounded-xl overflow-hidden bg-surface-container cursor-pointer group border-2 border-dashed border-outline-variant hover:border-primary transition-colors"
            >
              {imageUrl ? (
                <>
                  <img src={imageUrl} alt="product" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="text-white font-label font-bold text-sm flex items-center gap-2">
                      <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>upload</span>
                      Change
                    </span>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-secondary">
                  {uploading ? (
                    <span className="material-symbols-outlined animate-spin text-primary" style={{ fontSize: '32px' }}>
                      progress_activity
                    </span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined mb-2" style={{ fontSize: '36px' }}>add_photo_alternate</span>
                      <span className="font-label text-sm">Click to upload image</span>
                    </>
                  )}
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </div>

          {/* Title */}
          <div>
            <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Heritage Sherwani"
              className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition rounded-t-lg font-body text-on-surface"
            />
          </div>

          {/* Subtitle */}
          <div>
            <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">
              Subtitle / Material
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Banarasi Silk Blend"
              className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-base outline-none transition rounded-t-lg font-body text-on-surface"
            />
          </div>

          {/* Badge + Section row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">
                Badge (optional)
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-sm outline-none rounded-t-lg font-body text-on-surface appearance-none"
              >
                {BADGES.map(b => (
                  <option key={b} value={b}>{b || '— none —'}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-label text-xs font-bold text-outline uppercase mb-2 block">
                Section *
              </label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="w-full bg-surface-container-low border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-sm outline-none rounded-t-lg font-body text-on-surface appearance-none"
              >
                {SECTIONS.map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-7 py-5 bg-surface-container-low border-t border-outline-variant/20 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl font-label font-bold text-sm text-secondary border border-outline-variant hover:bg-surface-container transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || !title.trim()}
            className="px-7 py-2.5 rounded-xl font-label font-bold text-sm cta-gradient text-on-primary shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {saving ? (
              <>
                <span className="material-symbols-outlined animate-spin" style={{ fontSize: '16px' }}>progress_activity</span>
                Saving…
              </>
            ) : (
              <>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>check</span>
                {product ? 'Save Changes' : 'Add to Collection'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
