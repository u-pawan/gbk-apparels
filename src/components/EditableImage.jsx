import { useRef, useState } from 'react'
import { useContent } from '../contexts/ContentContext'

/**
 * Renders an <img> normally.
 * In edit mode: shows a hover overlay with "Change Image" button.
 *
 * Props:
 *   contentKey  – Firestore key for the image URL
 *   defaultSrc  – imported local image used as fallback
 *   alt, className, style – forwarded to <img>
 *   storagePath – prefix path in Firebase Storage (e.g. "content/home")
 */
export default function EditableImage({
  contentKey,
  defaultSrc,
  alt = '',
  className = '',
  style,
  storagePath = 'content',
}) {
  const { get, set, editMode, uploadImage } = useContent()
  const src = get(contentKey, '') || defaultSrc
  const fileRef = useRef()
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadImage(file, `${storagePath}/${contentKey}/${Date.now()}_${file.name}`)
      set(contentKey, url)
    } finally {
      setUploading(false)
    }
  }

  if (!editMode) {
    return <img src={src} alt={alt} className={className} style={style} />
  }

  return (
    <div className="relative group">
      <img
        src={src}
        alt={alt}
        className={className}
        style={style}
      />
      {/* Hover overlay */}
      <button
        type="button"
        onClick={() => fileRef.current.click()}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        disabled={uploading}
      >
        {uploading ? (
          <span className="material-symbols-outlined text-white animate-spin" style={{ fontSize: '28px' }}>
            progress_activity
          </span>
        ) : (
          <>
            <span className="material-symbols-outlined text-white mb-1" style={{ fontSize: '28px' }}>
              upload
            </span>
            <span className="text-white font-label font-bold text-xs tracking-widest uppercase">
              Change Image
            </span>
          </>
        )}
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />
    </div>
  )
}
