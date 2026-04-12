import { useState } from 'react'
import { Link } from 'react-router-dom'
import PrivacyPolicyModal from './PrivacyPolicyModal'
import ContactFormModal from './ContactFormModal'

export default function Footer() {
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [showContact, setShowContact] = useState(false)

  return (
    <>
      <footer className="bg-slate-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2 space-y-5">
              <div>
                <span className="text-2xl font-headline text-orange-400">GBK Apparels</span>
                <p className="text-xs font-label uppercase tracking-widest text-slate-400 mt-1">
                  Top Label Manufacturer · Hyderabad
                </p>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-body max-w-sm">
                Hyderabad's premier label manufacturer and custom clothing brand. Crafting excellence in ethnic wear, formal suits, corporate uniforms and bespoke garments since 1994.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/gbkapparel?igsh=YXI5YWNqeHRkMjRq&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:bg-slate-700 transition-all"
                  title="Follow us on Instagram"
                  aria-label="Instagram"
                >
                  <span className="material-symbols-outlined text-xl" style={{ fontSize: '20px' }}>photo_camera</span>
                </a>
                <a
                  href="https://maps.app.goo.gl/TKDwwRb416xvuFra7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:bg-slate-700 transition-all"
                  title="Find us on Google Maps"
                  aria-label="Google Maps"
                >
                  <span className="material-symbols-outlined text-xl" style={{ fontSize: '20px' }}>location_on</span>
                </a>
                <button
                  onClick={() => setShowContact(true)}
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:bg-slate-700 transition-all"
                  title="Contact us"
                  aria-label="Email"
                >
                  <span className="material-symbols-outlined text-xl" style={{ fontSize: '20px' }}>mail</span>
                </button>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h5 className="font-headline font-bold mb-5 text-xs uppercase tracking-widest text-white">
                Explore
              </h5>
              <ul className="space-y-3 font-body text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Our Story', to: '/our-story' },
                  { label: 'Collection', to: '/collection' },
                  { label: 'Custom Fit', to: '/custom-fit' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-400 hover:text-orange-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5 className="font-headline font-bold mb-5 text-xs uppercase tracking-widest text-white">
                Contact
              </h5>
              <ul className="space-y-3 font-body text-sm text-slate-400">
                <li>
                  <a
                    href="mailto:gbkapparels@gmail.com"
                    className="hover:text-orange-400 transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>mail</span>
                    gbkapparels@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.app.goo.gl/TKDwwRb416xvuFra7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-400 transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>location_on</span>
                    Hyderabad, Telangana
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setShowContact(true)}
                    className="text-orange-400 font-semibold hover:underline transition font-label text-sm"
                  >
                    Send a Message →
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Keywords band (SEO) */}
          <div className="border-t border-slate-800 py-6 mb-2">
            <p className="text-slate-600 text-xs font-label text-center leading-relaxed">
              Label Manufacturer Hyderabad · Garment Manufacturer Hyderabad · Custom Clothing Hyderabad · Ethnic Wear · Corporate Uniforms · Bespoke Tailoring · Bulk Orders · Telangana
            </p>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-slate-500 font-label text-xs">
              © {new Date().getFullYear()} GBK Apparels. All rights reserved.
            </span>
            <div className="flex gap-6 text-xs font-label">
              <button
                onClick={() => setShowPrivacy(true)}
                className="text-slate-500 hover:text-orange-400 transition-colors"
              >
                Privacy Policy
              </button>
              <span className="text-slate-700">·</span>
              <button
                onClick={() => setShowContact(true)}
                className="text-slate-500 hover:text-orange-400 transition-colors"
              >
                Contact Us
              </button>
              <span className="text-slate-700">·</span>
              <a
                href="https://maps.app.goo.gl/TKDwwRb416xvuFra7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-orange-400 transition-colors"
              >
                Find Us
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyPolicyModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
      <ContactFormModal isOpen={showContact} onClose={() => setShowContact(false)} />
    </>
  )
}
