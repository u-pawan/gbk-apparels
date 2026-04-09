// src/components/Hero.jsx
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const { scrollY } = useScroll()
  const yText = useTransform(scrollY, [0, 600], [0, -300])
  const scaleIll = useTransform(scrollY, [0, 600], [1, 1.5])
  const opacityText = useTransform(scrollY, [0, 400], [1, 0])
  const blob1Y = useTransform(scrollY, [0, 600], [0, 200])
  const blob2Y = useTransform(scrollY, [0, 600], [0, -150])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <motion.div className="absolute inset-0 -z-10">
        <motion.div style={{ y: blob1Y }} className="absolute top-0 -left-20 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-60" />
        <motion.div style={{ y: blob2Y }} className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-60" />
      </motion.div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div style={{ y: yText, opacity: opacityText }} className="space-y-6 text-center md:text-left">
          <div className="inline-block px-4 py-1 rounded-full bg-orange-100 text-orange-600 font-semibold text-sm -rotate-2">
            EST. 2025
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl text-gray-800 leading-tight font-handwritten ">
            Fabrics that feel like a <span className="text-orange-500 underline decoration-wavy decoration-2">hug</span>.
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-lg mx-auto md:mx-0">
            Remember the comfort of your favorite childhood t-shirt? We stitch that feeling into every piece.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start pt-4">
            <a href="#products" className="btn-nostalgia">Explore Collection</a>
            <a href="#story" className="btn-nostalgia-outline">Read Our Story</a>
          </div>
        </motion.div>

        <motion.div style={{ scale: scaleIll }} className="flex justify-center">
          <svg viewBox="0 0 500 400" className="w-full max-w-lg drop-shadow-2xl">
            {/* Full clothesline SVG from original */}
            <circle cx="400" cy="80" r="40" fill="#FFD700" opacity="0.8" className="animate-pulse" />
            <path d="M50 80 Q70 60 90 80 T130 80 T170 80" fill="none" stroke="white" strokeWidth="20" opacity="0.8" className="animate-float" />
            <path d="M300 120 Q320 100 340 120 T380 120" fill="none" stroke="white" strokeWidth="15" opacity="0.6" className="animate-float delay-2" />
            <path d="M20 100 Q 250 150 480 80" stroke="#718096" strokeWidth="3" fill="none" />
            {/* Shirt, Dress, Pants with sway animation */}
            <g className="animate-sway" style={{ transformOrigin: '120px 115px' }}>
              <path d="M120 115 L120 130" stroke="#718096" strokeWidth="2" />
              <path d="M90 140 L110 130 L130 130 L150 140 L150 160 L130 150 L130 200 L110 200 L110 150 L90 160 Z" fill="#FC8181" stroke="#E53E3E" strokeWidth="2" />
              <rect x="117" y="112" width="6" height="10" rx="2" fill="#A0AEC0" />
            </g>

            {/* Dress Blue */}
            <g className="animate-sway-delayed" style={{ transformOrigin: '250px 125px' }}>
              <path d="M250 125 L250 140" stroke="#718096" strokeWidth="2" />
              <path d="M230 150 L250 140 L270 150 L280 210 Q250 220 220 210 Z" fill="#63B3ED" stroke="#3182CE" strokeWidth="2" />
              {/* Pocket */}
              <path d="M245 170 h10 v10 h-10 z" fill="#bee3f8" />
              {/* Clip */}
              <rect x="247" y="122" width="6" height="10" rx="2" fill="#A0AEC0" />
            </g>

            {/* Pants Green */}
            <g className="animate-sway-slow" style={{ transformOrigin: '380px 105px' }}>
              <path d="M380 105 L380 120" stroke="#718096" strokeWidth="2" />
              <path d="M360 120 H400 V160 L390 200 H370 V160 H390 V130 H370 V160 H350 V120 Z" fill="#68D391" stroke="#38A169" strokeWidth="2" />
              {/* Clip */}
              <rect x="377" y="102" width="6" height="10" rx="2" fill="#A0AEC0" />
            </g>
          </svg>
        </motion.div>
      </div>

      <div className="absolute bottom-0 w-full">
        <svg className="w-full h-24 text-white" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  )
}