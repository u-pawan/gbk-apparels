// src/components/Products.jsx
import { useState } from 'react'
import Collection from './Collection'
import playtimeImg from '../assets/image/playtime.png'
import meetingImg from '../assets/image/Meeting.png'
import festiveImg from '../assets/image/festive.png'

const collections = [
  {
    title: "Playtime Comfort",
    desc: "Soft, breathable cottons perfect for lazy Sunday afternoons or coffee runs with old friends.",
    tag: "CASUAL",
    image: playtimeImg
  },
  {
    title: "The Big Meeting",
    desc: "Sharp cuts and crisp fabrics for when you need to make your mark on the world. Confidence included.",
    tag: "FORMAL",
    image: meetingImg
  },
  {
    title: "Festive Joy",
    desc: "Timeless patterns and vibrant colors that remind you of family gatherings, sweets, and laughter.",
    tag: "ETHNIC",
    image: festiveImg
  }
]

export default function Products() {
  const [showCollection, setShowCollection] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('')

  const openCollection = (category) => {
    setSelectedCategory(category)
    setShowCollection(true)
  }

  return (
    <>
      <section id="products" className="py-24 bg-[#fdfbf7]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl text-gray-800 mb-4 font-handwritten">Our Collections</h2>
            <p className="text-xl text-gray-500 font-handwritten">Dressing you for every chapter of your life.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {collections.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl shadow-lg overflow-hidden border-t-8 border-orange transition-all duration-500 hover:-translate-y-3"
              >
                {/* Collection Image */}
                <div className="h-64 bg-gradient-to-b from-orange-50 to-white relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-full text-sm font-bold text-gray-700 shadow">
                    {item.tag}
                  </div>
                </div>

                {/* Text aligned to LEFT */}
                <div className="p-8 text-left">
                  <h3 className="text-3xl font-handwritten text-gray-800 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">{item.desc}</p>
                  <button
                    onClick={() => openCollection(item.tag)}
                    className="collection-text font-bold font-handwritten text-xl hover:underline inline-block"
                  >
                    View Collection →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Collection Modal */}
      <Collection
        isOpen={showCollection}
        onClose={() => setShowCollection(false)}
        category={selectedCategory}
      />
    </>
  )
}