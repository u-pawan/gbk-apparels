import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useContent } from '../contexts/ContentContext'

export default function EditFAB() {
  const { user, login, logout } = useAuth()
  const { editMode, setEditMode, publish, cancelEdit, isDirty, isSaving } = useContent()
  const [showLoginHint, setShowLoginHint] = useState(false)
  const [loggingIn, setLoggingIn] = useState(false)

  const handleLogin = async () => {
    setLoggingIn(true)
    try {
      await login()
    } catch {
      // user closed popup
    } finally {
      setLoggingIn(false)
    }
  }

  // ── Not logged in: subtle admin button ──
  if (!user) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        {showLoginHint && (
          <div className="mb-3 bg-surface-container-lowest rounded-xl shadow-xl p-4 max-w-[220px] border border-outline-variant/20 text-right">
            <p className="text-xs font-label text-secondary mb-3 leading-relaxed">
              Sign in with your Google account to edit the site content.
            </p>
            <button
              onClick={handleLogin}
              disabled={loggingIn}
              className="w-full cta-gradient text-on-primary py-2 rounded-lg font-label font-bold text-sm flex items-center justify-center gap-2"
            >
              {loggingIn ? (
                <span className="material-symbols-outlined animate-spin" style={{ fontSize: '16px' }}>progress_activity</span>
              ) : (
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>account_circle</span>
              )}
              Sign in with Google
            </button>
          </div>
        )}
        <button
          onClick={() => setShowLoginHint(v => !v)}
          className="w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant/30 shadow-lg flex items-center justify-center text-outline hover:text-primary hover:border-primary transition-all"
          title="Admin login"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>lock</span>
        </button>
      </div>
    )
  }

  // ── Logged in, not in edit mode ──
  if (!editMode) {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <div className="bg-surface-container-lowest rounded-xl shadow-xl px-4 py-2.5 border border-outline-variant/20 flex items-center gap-3">
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-7 h-7 rounded-full"
          />
          <span className="font-label text-xs font-semibold text-secondary max-w-[120px] truncate">
            {user.displayName}
          </span>
          <button
            onClick={logout}
            className="text-outline hover:text-red-500 transition ml-1"
            title="Sign out"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>logout</span>
          </button>
        </div>
        <button
          onClick={() => setEditMode(true)}
          className="flex items-center gap-2 cta-gradient text-on-primary px-5 py-3 rounded-full font-label font-bold text-sm shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>edit</span>
          Edit Site
        </button>
      </div>
    )
  }

  // ── In edit mode: top banner + publish/cancel ──
  return (
    <>
      {/* Top banner */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-primary text-on-primary px-6 py-2.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>
            edit
          </span>
          <span className="font-label font-bold text-sm">
            Edit Mode
          </span>
          {isDirty && (
            <span className="bg-on-primary/20 text-on-primary px-2.5 py-0.5 rounded-full font-label text-xs">
              Unsaved changes
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-label text-xs text-on-primary/70 hidden sm:block">
            Click any text or image to edit · Add products in Collection
          </span>
          <button
            onClick={cancelEdit}
            className="px-4 py-1.5 rounded-full border border-on-primary/30 font-label font-bold text-sm text-on-primary hover:bg-on-primary/10 transition"
          >
            Discard
          </button>
          <button
            onClick={publish}
            disabled={isSaving}
            className="bg-white text-primary px-5 py-1.5 rounded-full font-label font-bold text-sm shadow-lg hover:bg-primary-fixed transition flex items-center gap-2 disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <span className="material-symbols-outlined animate-spin" style={{ fontSize: '16px' }}>progress_activity</span>
                Publishing…
              </>
            ) : (
              <>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>publish</span>
                Publish
              </>
            )}
          </button>
        </div>
      </div>

      {/* Push page content down so banner doesn't overlap navbar */}
      <div className="h-11" />
    </>
  )
}
