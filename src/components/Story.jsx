import { motion } from 'framer-motion'
import { useState } from 'react'
import StoriesModal from './StoriesModal'

export default function Story() {
  const [showStories, setShowStories] = useState(false)

  return (
    <>
      <section id="story" className="py-24 bg-white relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 max-w-4xl mx-auto text-center"
        >
          <span className="collection-text font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 leading-tight font-handwritten">Do you remember the smell of fresh cotton?</h2>
          <div className="prose prose-lg mx-auto text-gray-600 font-medium space-y-6">
            <p>
              There was a time when clothes weren't just products; they were heirlooms. The shirt your mother ironed for your first school day. The saree your grandmother wore on Diwali. The formal shirt you bought for your first job interview.
            </p>
            <p>
              At <span className="font-bold text-gray-800">GBK Apparel</span>, we aren't just stitching fabrics together. We are trying to bring back that feeling. The feeling of quality that lasts, designs that tell a story, and comfort that feels like home.
            </p>
            <p>
              We blend traditional craftsmanship with modern cuts to create attire that respects your past while dressing you for the future.
            </p>
          </div>

          <div className="mt-12 flex flex-col items-center gap-6">
            <svg width="120" height="100" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M20 80 H100" stroke="#4A5568" strokeWidth="4" strokeLinecap="round" />
              <path d="M30 80 V50 C30 30 50 30 60 30 H90 V60" stroke="#4A5568" strokeWidth="4" strokeLinecap="round" />
              <circle cx="90" cy="35" r="10" stroke="#4A5568" strokeWidth="3" />
              <path d="M55 50 L65 50" stroke="#4A5568" strokeWidth="2" />
              <path d="M60 50 V70" stroke="#E53E3E" strokeWidth="2" />
            </svg>

            <button
              onClick={() => setShowStories(true)}
              className="btn-nostalgia text-xl px-8 py-4 hover:scale-105 transition-transform"
            >
              Read More Stories →
            </button>
          </div>
        </motion.div>
      </section>

      {/* Stories Modal */}
      <StoriesModal isOpen={showStories} onClose={() => setShowStories(false)} />
    </>
  )
}