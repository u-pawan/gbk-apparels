import { motion } from 'framer-motion'

export default function CustomTailor() {

  const openWhatsApp = () => {
    // 1. REPLACE THIS WITH YOUR WHATSAPP NUMBER (include country code, no +)
    // Example: "919876543210" for India
    const myPhoneNumber = "91XXXXXXXXXX"

    // 2. Default starter message
    const message = "Hello! I'm interested in a custom outfit. Can we discuss the details?"

    // 3. Open WhatsApp
    const url = `https://wa.me/${9963921166}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <section id="custom" className="py-24 bg-orange-50 relative overflow-hidden">
      {/* Tape Measure Decoration */}
      <div className="absolute top-0 w-full h-4 bg-yellow-300 border-y border-yellow-500 flex justify-between px-2 text-[10px] text-yellow-700 opacity-50">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => <span key={n}>{n}</span>)}
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side: Animated Illustration */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <svg viewBox="0 0 400 300" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            <rect x="50" y="200" width="300" height="10" fill="#8B4513" rx="2" />
            <rect x="80" y="210" width="20" height="80" fill="#8B4513" />
            <rect x="300" y="210" width="20" height="80" fill="#8B4513" />
            <path d="M250 190 Q275 160 300 190 H320 Q295 150 250 180 Z" fill="#FC8181" />
            <path d="M260 195 Q285 170 310 195 H330 Q305 160 260 185 Z" fill="#63B3ED" />
            <g transform="translate(100, 180) rotate(-15)">
              <circle cx="0" cy="0" r="8" stroke="#4A5568" strokeWidth="2" fill="none" />
              <circle cx="20" cy="0" r="8" stroke="#4A5568" strokeWidth="2" fill="none" />
              <path d="M5 5 L50 30" stroke="#718096" strokeWidth="3" />
              <path d="M15 5 L50 -20" stroke="#718096" strokeWidth="3" />
            </g>
            <g className="animate-float" style={{ animationDelay: '1s' }}>
              <path d="M150 50 Q150 30 170 30 H280 Q300 30 300 50 V100 Q300 120 280 120 H200 L180 140 L190 120 H170 Q150 120 150 100 Z" fill="white" stroke="#CBD5E0" strokeWidth="2" />
              <text x="175" y="80" fontFamily="'Patrick Hand', cursive" fontSize="20" fill="#4A5568">Made just for</text>
              <text x="190" y="105" fontFamily="'Patrick Hand', cursive" fontSize="20" fill="#E53E3E">YOU!</text>
            </g>
          </svg>
        </motion.div>

        {/* Right Side: Text & Button */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Your Imagination, Stitched.</h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Just like those visits to the family tailor, we believe in the perfect fit. Want a specific color? A special embroidery? Or a size that's uniquely yours?
          </p>

          <div className="mt-8">
            <button
              onClick={openWhatsApp}
              className="group flex items-center justify-center gap-3 w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              {/* WhatsApp Icon SVG */}
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="text-lg">Chat with us on WhatsApp</span>
            </button>
            <p className="mt-4 text-sm text-gray-500">
              Click to start a conversation directly with us.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}