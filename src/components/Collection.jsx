// src/components/Collection.jsx
import { X, Star } from 'lucide-react'
import { useEffect } from 'react'
import collectionsData from '../data/collections.json'

// Import images for proper bundling
import sunsetImg from '../assets/image/sunset.png'
import floralImg from '../assets/image/floral.png'
import denimImg from '../assets/image/denim.png'
import ethnicM1Img from '../assets/image/Ethinic_m1.png'
import ethnicW1Img from '../assets/image/ethinc_W1.png'
import ethnicW2Img from '../assets/image/ethinic_w2.png'
import fm1Img from '../assets/image/fm_1.png'
import fm2Img from '../assets/image/fm_2.png'
import fm3Img from '../assets/image/fm_3.png'

export default function Collection({ isOpen, onClose, category }) {
  // Disable background scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  if (!isOpen) return null

  // Map specific items to local images
  const getImageUrl = (item) => {
    // Use local images for collection items
    const imageMap = {
      // Casual
      1: sunsetImg,      // Sunset Cotton Shirt
      4: floralImg,      // Floral Summer Dress
      7: denimImg,       // Denim Casual Jeans
      // Ethnic
      2: ethnicM1Img,    // Midnight Blue Kurta
      5: ethnicW1Img,    // Festive Red Saree
      8: ethnicW2Img,    // Silk Festive Lehenga
      // Formal
      3: fm1Img,         // Classic White Formal
      6: fm2Img,         // Charcoal Suit Set
      9: fm3Img          // Navy Blazer
    }

    // Return local image if available, otherwise fallback to Unsplash
    return imageMap[item.id] || `https://source.unsplash.com/random/400x500/?${item.category.toLowerCase()},clothing&sig=${item.id}`
  }

  // Filter items by category
  const filteredItems = category
    ? collectionsData.collections.filter(item =>
      item.category.toUpperCase() === category.toUpperCase()
    )
    : collectionsData.collections

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
      <div className="relative w-full max-w-6xl h-[90vh] bg-[#fdfbf7] rounded-3xl shadow-2xl overflow-hidden border-4 border-gray-200 flex flex-col">

        {/* Header */}
        <div className="shrink-0 px-10 pt-10 pb-8 text-center relative bg-gradient-to-b from-orange-50 to-transparent">
          <button onClick={onClose} className="absolute top-6 right-6 bg-white rounded-full p-3 shadow-xl hover:scale-110 transition z-10">
            <X className="w-6 h-6 text-gray-800" />
          </button>

          <svg className="w-full max-w-2xl mx-auto opacity-25 mb-6" viewBox="0 0 500 100">
            <path d="M20 40 Q250 80 480 40" stroke="#718096" strokeWidth="3" fill="none" />
            <g className="animate-sway" style={{ transformOrigin: '120px 55px' }}>
              <path d="M120 55 L120 70" stroke="#718096" strokeWidth="2" />
              <rect x="100" y="70" width="40" height="45" rx="6" fill="#FC8181" stroke="#E53E3E" strokeWidth="2" />
              <path d="M110 70 L110 75 M130 70 L130 75" stroke="#E53E3E" strokeWidth="2" />
              <circle cx="120" cy="85" r="2" fill="#E53E3E" />
            </g>
            <g className="animate-sway-delayed" style={{ transformOrigin: '250px 58px' }}>
              <path d="M250 58 L250 73" stroke="#718096" strokeWidth="2" />
              <path d="M230 73 L250 73 L270 73 L275 113 Q250 118 225 113 Z" fill="#63B3ED" stroke="#3182CE" strokeWidth="2" />
              <path d="M228 88 L272 88" stroke="#3182CE" strokeWidth="3" />
            </g>
            <g className="animate-sway-slow" style={{ transformOrigin: '380px 52px' }}>
              <path d="M380 52 L380 67" stroke="#718096" strokeWidth="2" />
              <rect x="360" y="67" width="40" height="48" rx="6" fill="#68D391" stroke="#38A169" strokeWidth="2" />
              <path d="M365 75 L370 75 L370 82 L365 82 Z" fill="#48BB78" stroke="#38A169" />
              <path d="M390 75 L395 75 L395 82 L390 82 Z" fill="#48BB78" stroke="#38A169" />
            </g>
          </svg>

          <h2 className="text-4xl md:text-5xl font-handwritten text-orange">
            {category ? `${category} Collection` : 'Our Full Collection'}
          </h2>
          <p className="text-lg text-gray-600 mt-2">
            Handpicked with love • Stitched with memories
          </p>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-10 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 group">
                <div className="relative">
                  <img src={getImageUrl(item)} alt={item.name} className="w-full h-96 object-cover" />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-orange-600 shadow flex items-center gap-2">
                    <Star className="w-4 h-4 fill-orange-600" />
                    {item.category}
                  </span>
                </div>
                <div className="p-8 text-left">
                  <h3 className="text-2xl md:text-3xl font-handwritten text-gray-800 mb-4">{item.name}</h3>
                  <p className="text-base text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Card - Centered */}
          <div className="flex justify-center mt-10">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl shadow-xl border-2 border-dashed border-orange-300 p-8 w-full max-w-md group hover:shadow-2xl transition-all duration-500">
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="w-20 h-20 mx-auto bg-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-400 rounded-full animate-ping"></div>
                  <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-orange-300 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-3xl font-handwritten text-orange-600">More Coming Soon!</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We're crafting new designs to add to our {category ? category.toLowerCase() : ''} collection. Stay tuned!
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-orange-500 font-semibold">
                  <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                  New arrivals on the way
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}