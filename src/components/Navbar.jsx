// src/components/Navbar.jsx
import { useState } from 'react'
import { Menu } from 'lucide-react'
import logo from '../assets/image/logo1.jpg'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fdfbf7]/90 backdrop-blur-sm border-b border-gray-100 py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="text-3xl font-bold font-handwritten text-gray-800 flex items-center gap-2 group">
          <img
            src={logo}
            alt="GBK Apparel Logo"
            className="w-10 h-10 rounded-full object-cover border-2 border-black group-hover:scale-110 transition-transform duration-300"
          />
          GBK Apparel
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#home" className="font-handwritten text-lg text-gray-700 hover:text-orange transition-colors">Home</a>
          <a href="#story" className="font-handwritten text-lg text-gray-700 hover:text-orange transition-colors">Our Story</a>
          <a href="#products" className="font-handwritten text-lg text-gray-700 hover:text-orange transition-colors">Collection</a>
          <a href="#custom" className="font-handwritten text-lg text-gray-700 hover:text-orange transition-colors">Custom Fit</a>
          <a href="#contact" className="btn-nostalgia text-lg px-7 py-3">Say Hello</a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-700">
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden bg-[#fdfbf7] border-t border-gray-200 py-8">
          <div className="container mx-auto px-6 space-y-6 text-center">
            <a href="#home" onClick={closeMenu} className="block text-2xl font-handwritten text-gray-700 hover:text-orange transition">Home</a>
            <a href="#story" onClick={closeMenu} className="block text-2xl font-handwritten text-gray-700 hover:text-orange transition">Our Story</a>
            <a href="#products" onClick={closeMenu} className="block text-2xl font-handwritten text-gray-700 hover:text-orange transition">Collection</a>
            <a href="#custom" onClick={closeMenu} className="block text-2xl font-handwritten text-gray-700 hover:text-orange transition">Tailor Shop</a>
            <a href="#contact" onClick={closeMenu} className="btn-nostalgia inline-block px-10 py-4 text-xl">Say Hello</a>
          </div>
        </div>
      )}
    </nav>
  )
}