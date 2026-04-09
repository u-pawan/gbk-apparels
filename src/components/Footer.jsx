// src/components/Footer.jsx
import { Twitter, Instagram, MapPin } from 'lucide-react'
import { useState } from 'react'
import PrivacyPolicyModal from './PrivacyPolicyModal'
import ContactFormModal from './ContactFormModal'

export default function Footer() {
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)

  return (
    <>
      <footer id="contact" className="bg-[#2d3748] text-white pt-20 pb-10 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-3xl font-handwritten text-orange-400">GBK Apparel</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Crafting excellence in garment fashion. Weaving memories into fabrics since 2025.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition"><Twitter className="w-6 h-6" /></a>
                <a href="https://www.instagram.com/gbkapparel?igsh=YXI5YWNqeHRkMjRq&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition"><Instagram className="w-6 h-6" /></a>
                <a
                  href="https://maps.app.goo.gl/TKDwwRb416xvuFra7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-orange-400 transition"
                  title="Visit our location"
                >
                  <MapPin className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-handwritten text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#story" className="hover:text-orange-400">Our Story</a></li>
                <li><a href="#products" className="hover:text-orange-400">Collections</a></li>
                <li><a href="#custom" className="hover:text-orange-400">Custom Fit</a></li>
                <li>
                  <button
                    onClick={() => setShowPrivacyPolicy(true)}
                    className="hover:text-orange-400 transition"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-handwritten text-white mb-4">Drop a Line</h4>
              <p className="text-gray-400 text-sm mb-2">We love reading your letters (and emails).</p>
              <button
                onClick={() => setShowContactForm(true)}
                className="text-orange-400 font-bold hover:underline transition"
              >
                Contact Us
              </button>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-xs text-gray-500">
            <p>&copy; 2025 GBK Apparel. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal isOpen={showPrivacyPolicy} onClose={() => setShowPrivacyPolicy(false)} />

      {/* Contact Form Modal */}
      <ContactFormModal isOpen={showContactForm} onClose={() => setShowContactForm(false)} />
    </>
  )
}