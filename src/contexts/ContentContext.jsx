import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import {
  doc, onSnapshot, setDoc,
  collection, addDoc, updateDoc, deleteDoc,
  serverTimestamp, query, orderBy
} from 'firebase/firestore'
import {
  ref as storageRef, uploadBytes, getDownloadURL
} from 'firebase/storage'
import { db, storage } from '../lib/firebase'

const ContentContext = createContext(null)

// ─── Default content (shown before Firestore loads or if nothing saved yet) ──
const DEFAULTS = {
  'home.heroLine1':    'The Art of',
  'home.heroLine2':    'Custom Fit',
  'home.heroSubtitle': 'Experience tailoring that transcends measurements. GBK Apparels blends 30 years of Hyderabad craftsmanship with modern precision engineering — from individual bespoke pieces to large-scale label manufacturing.',
  'home.stat1Value':   '30+',  'home.stat1Label':   'Years of Craft',
  'home.stat2Value':   '5000+', 'home.stat2Label':  'Labels Produced',
  'home.stat3Value':   '100%',  'home.stat3Label':  'Custom Fit',
  'home.stat4Value':   'Hyderabad', 'home.stat4Label': 'Proudly From',
  'home.ctaTitle1':    'Inquire for Your',
  'home.ctaTitle2':    'Custom Fit',
  'home.ctaSubtitle':  'Whether you need one bespoke outfit or 1,000 branded uniforms — our Hyderabad atelier is ready.',

  'story.heroLine1':   'The Thread of',
  'story.heroLine2':   'Tradition.',
  'story.heroSubtitle': "Every masterpiece begins with a single measurement. At GBK Apparels, we don't just stitch fabric — we sculpt identity through the timeless art of bespoke tailoring, rooted in Hyderabad's rich textile heritage.",
  'story.fabricTitle': 'The Alchemy of Curated Fabrics',
  'story.fabricBody1': "We believe that fabric is the canvas upon which identity is written. Our journey begins at India's heritage textile districts — selecting only the finest Banarasi silks, Hyderabadi brocades and artisan-woven cloth.",
  'story.fabricBody2': "Whether it's the weight of a fine flannel or the ethereal breathability of handloom cotton, every selection is made with the wearer's narrative in mind.",
  'story.quote':       '"Dress is a piece of art that covers the body. It should be as unique as the soul it protects."',

  'collection.heroLine1':   'Curated',
  'collection.heroLine2':   'Masterpieces',
  'collection.heroSubtitle': "Explore our seasonal lines, where Hyderabad's traditional craftsmanship meets avant-garde tailoring. Each piece is customizable to your exact preferences.",
  'collection.formalTitle':   'The Formal Suite',
  'collection.formalSubtitle': 'Precision tailored for the modern professional. Bulk corporate orders welcome.',
  'collection.ethnicTitle':   'The Ethnic Anthology',
  'collection.casualTitle':   'Casual & Festive',

  'customfit.heroLine1':   'The Art of',
  'customfit.heroLine2':   'Precision Tailoring.',
  'customfit.heroSubtitle': "Beyond off-the-rack. GBK Apparels — Hyderabad's premier label manufacturer — delivers a custom fit experience where every stitch is mapped to your unique silhouette.",
  'customfit.stat1Value':  '42+',  'customfit.stat1Label':  'Measurements',
  'customfit.stat2Value':  '30+',  'customfit.stat2Label':  'Years in Hyderabad',
  'customfit.stat3Value':  '5000+','customfit.stat3Label':  'Labels Made',
}

export function ContentProvider({ children }) {
  const [saved, setSaved]       = useState({})   // live from Firestore
  const [draft, setDraft]       = useState({})   // pending local edits
  const [products, setProducts] = useState([])
  const [editMode, setEditMode] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // ── Subscribe to page content ──
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'site', 'pages'), (snap) => {
      if (snap.exists()) setSaved(snap.data())
    })
    return unsub
  }, [])

  // ── Subscribe to products (real-time) ──
  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('order', 'asc'))
    const unsub = onSnapshot(q, (snap) => {
      setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return unsub
  }, [])

  // ── Resolve value: draft → saved → default ──
  const get = useCallback((key, fallback = '') =>
    draft[key] ?? saved[key] ?? DEFAULTS[key] ?? fallback,
    [draft, saved]
  )

  // ── Queue a draft change ──
  const set = useCallback((key, value) =>
    setDraft(prev => ({ ...prev, [key]: value })),
    []
  )

  const isDirty = Object.keys(draft).length > 0

  // ── Publish: flush draft → Firestore ──
  const publish = async () => {
    setIsSaving(true)
    try {
      await setDoc(doc(db, 'site', 'pages'), { ...saved, ...draft }, { merge: true })
      setDraft({})
      setEditMode(false)
    } finally {
      setIsSaving(false)
    }
  }

  // ── Cancel edit mode ──
  const cancelEdit = () => {
    setDraft({})
    setEditMode(false)
  }

  // ── Product CRUD ──
  const addProduct = async (data) => {
    await addDoc(collection(db, 'products'), {
      ...data,
      order: products.length,
      createdAt: serverTimestamp(),
    })
  }

  const updateProduct = async (id, data) => {
    await updateDoc(doc(db, 'products', id), data)
  }

  const deleteProduct = async (id) => {
    await deleteDoc(doc(db, 'products', id))
  }

  // ── Image upload to Firebase Storage ──
  const uploadImage = async (file, path) => {
    const ref = storageRef(storage, path)
    const snap = await uploadBytes(ref, file)
    return getDownloadURL(snap.ref)
  }

  return (
    <ContentContext.Provider value={{
      get, set, isDirty,
      products, addProduct, updateProduct, deleteProduct,
      uploadImage,
      editMode, setEditMode,
      publish, cancelEdit,
      isSaving,
    }}>
      {children}
    </ContentContext.Provider>
  )
}

export const useContent = () => useContext(ContentContext)
