// src/components/StoriesModal.jsx
import { X, Calendar, User } from 'lucide-react'
import { useEffect } from 'react'
import aboutImage from '../assets/image/about.png'

const sampleStories = [
    {
        id: 1,
        title: "The First Day Shirt",
        author: "Priya Mehta",
        date: "15th March, 2024",
        excerpt: "A mother's love stitched into every thread of a school uniform...",
        story: "I still remember walking into that uniform shop with my mother, her hands gently running across fabrics, searching for the softest cotton. 'This is for your first day,' she said, 'it needs to be perfect.' That white shirt wasn't just a uniform—it was her way of wrapping me in courage. Every morning, as she ironed it with care, I could feel her prayers folded into each crease. Twenty years later, I do the same for my daughter.",
        category: "Memories",
        image: "school,uniform"
    },
    {
        id: 2,
        title: "Grandmother's Diwali Saree",
        author: "Vikram Sharma",
        date: "2nd November, 2023",
        excerpt: "The richness of tradition woven into six yards of grace...",
        story: "Every Diwali, my grandmother would bring out her special red saree—the one with golden borders that seemed to glow in the lamplight. She'd tell us stories of how my grandfather had gifted it to her on their first Diwali together. The fabric carried decades of celebrations, the scent of incense, the warmth of family gatherings. When she passed, my mother wore it. Now, it hangs in my sister's wardrobe, waiting for the next generation to carry forward the tradition.",
        category: "Tradition",
        image: "saree,traditional"
    },
    {
        id: 3,
        title: "The Interview Suit",
        author: "Rahul Kapoor",
        date: "8th January, 2024",
        excerpt: "How a perfectly tailored suit changed the course of a life...",
        story: "I was a college graduate with big dreams and an empty wallet. That interview was my one shot. My father took me to a local tailor, counted every rupee carefully, and said, 'A good suit is an investment in yourself.' The charcoal grey suit that emerged from that shop fit like it was made for destiny. I got the job. Ten promotions later, I still wear that suit to important meetings. It reminds me of where I started, and the man who believed in me.",
        category: "Aspirations",
        image: "suit,formal"
    },
    {
        id: 4,
        title: "Summer Cotton Memories",
        author: "Anjali Verma",
        date: "25th May, 2024",
        excerpt: "The simple joy of cotton clothes in scorching summers...",
        story: "Growing up in Delhi's heat, my mother swore by cotton. 'Breathes with you,' she'd say, hanging freshly washed cotton kurtas on the terrace. I remember those lazy summer afternoons, the smell of sun-dried cotton, the cool touch against my skin. Fast fashion tried to steal me away with synthetic promises, but nothing compares to the honest comfort of pure cotton. Now I dress my children the same way, teaching them that some traditions are worth keeping.",
        category: "Comfort",
        image: "cotton,summer"
    },
    {
        id: 5,
        title: "The Wedding Sherwani",
        author: "Arjun Patel",
        date: "12th February, 2024",
        excerpt: "Three generations, one design, infinite love...",
        story: "My grandfather wore a cream sherwani with intricate gold embroidery on his wedding day. My father chose the same design for his. When my turn came, there was no question—I walked into the same tailor shop my grandfather had visited 60 years ago. The old craftsman's son now runs it. He pulled out the original design from a dusty ledger and smiled, 'Your family has good taste.' As I stood at the altar, I felt them both standing beside me, stitched into every thread.",
        category: "Heritage",
        image: "wedding,sherwani"
    },
    {
        id: 6,
        title: "The Comfort Dress",
        author: "Meera Iyer",
        date: "30th April, 2024",
        excerpt: "Finding strength in the familiar fabric of self-love...",
        story: "After a difficult breakup, I went shopping—not for revenge dressing, but for healing. I found a simple floral dress, nothing fancy, just soft fabric that felt like a hug. I wore it on my first solo trip, to coffee dates with myself, to art galleries where I rediscovered my passions. That dress witnessed my journey back to me. It's faded now, but I'll never throw it away. Some clothes don't just cover us—they hold us together when we're falling apart.",
        category: "Self-Love",
        image: "dress,floral"
    }
]

export default function StoriesModal({ isOpen, onClose }) {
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

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
            <div className="relative w-full max-w-7xl h-[95vh] bg-[#fdfbf7] rounded-3xl shadow-2xl overflow-hidden border-4 border-gray-200 flex flex-col">

                {/* Header */}
                <div className="shrink-0 px-10 pt-10 pb-8 text-center relative bg-gradient-to-b from-orange-50 to-transparent">
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 bg-white rounded-full p-3 shadow-xl hover:scale-110 transition z-10"
                    >
                        <X className="w-6 h-6 text-gray-800" />
                    </button>

                    <h2 className="text-4xl md:text-5xl font-handwritten text-orange">
                        Stories From Our Hearts
                    </h2>
                    <p className="text-lg text-gray-600 mt-2">
                        Real memories • Real emotions • Stitched with love
                    </p>
                </div>

                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto px-10 pb-10">
                    {/* Featured Story - Our Mission */}
                    <div className="mb-12">
                        <div className="grid md:grid-cols-2 gap-0">
                            {/* Image Section */}
                            <div className="relative h-80 md:h-auto overflow-hidden">
                                <img
                                    src={aboutImage}
                                    alt="GBK Apparel Manufacturing"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                                <div className="absolute top-6 left-6 bg-orange-500 text-white px-6 py-3 rounded-full font-bold text-lg shadow-xl">
                                    Our Story
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-8 md:p-12 flex flex-col justify-center">
                                <h3 className="text-4xl md:text-5xl font-handwritten text-gray-800 mb-6 leading-tight">
                                    Building a Better Fashion Future
                                </h3>

                                <div className="space-y-4 text-gray-700 leading-relaxed">
                                    <p className="text-lg">
                                        <span className="font-bold text-orange-600">GBK Apparel</span> was founded with a passion for fashion and a vision to transform the manufacturing industry. Understanding the challenges faced by small to mid-sized fashion brands and export businesses, we aim to provide a reliable and ethical solution.
                                    </p>

                                    <p>
                                        Many brands struggle with high minimum order quantities (MOQs), unreliable supply chains, and a lack of transparency in garment production.
                                    </p>

                                    <p className="font-semibold text-gray-800">
                                        Our mission is to make high-quality, sustainable, and ethical manufacturing accessible to all fashion brands, regardless of size.
                                    </p>

                                    <p>
                                        We focus on responsible sourcing, fair labor practices, and efficient production to help brands bring their designs to life without unnecessary barriers.
                                    </p>

                                    <p className="text-lg font-medium text-orange-700 border-l-4 border-orange-500 pl-4 italic">
                                        At GBK Apparel, we believe in building a more sustainable and inclusive fashion industry. By offering a seamless and trustworthy manufacturing process, we empower brands to grow with confidence and create fashion that makes a difference.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Personal Stories Grid - Commented Out */}
                    {/* <h3 className="text-3xl font-handwritten text-gray-800 mb-6 text-center">Stories From Our Community</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {sampleStories.map((story) => (
                            <div
                                key={story.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 group flex flex-col h-[600px]"
                            >
                                <div className="relative overflow-hidden flex-shrink-0">
                                    <img
                                        src={`https://source.unsplash.com/random/400x300/?${story.image}&sig=${story.id}`}
                                        alt={story.title}
                                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-orange-600 shadow">
                                        {story.category}
                                    </span>
                                </div>

                                <div className="p-6 text-left flex flex-col flex-1 overflow-hidden">
                                    <h3 className="text-2xl font-handwritten text-gray-800 mb-3 flex-shrink-0">
                                        {story.title}
                                    </h3>

                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 flex-shrink-0">
                                        <div className="flex items-center gap-1">
                                            <User className="w-4 h-4" />
                                            <span>{story.author}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            <span>{story.date}</span>
                                        </div>
                                    </div>

                                    <p className="text-gray-600 italic mb-4 flex-shrink-0">
                                        {story.excerpt}
                                    </p>

                                    <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-orange-300 scrollbar-track-gray-100 hover:scrollbar-thumb-orange-400">
                                        <p className="text-gray-700 leading-relaxed">
                                            {story.story}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div> */}
                </div>
            </div>

            <style jsx>{`
                /* Custom scrollbar styles */
                .scrollbar-thin::-webkit-scrollbar {
                    width: 6px;
                }
                
                .scrollbar-thumb-orange-300::-webkit-scrollbar-thumb {
                    background-color: #fdba74;
                    border-radius: 3px;
                }
                
                .scrollbar-thumb-orange-400:hover::-webkit-scrollbar-thumb {
                    background-color: #fb923c;
                }
                
                .scrollbar-track-gray-100::-webkit-scrollbar-track {
                    background-color: #f3f4f6;
                    border-radius: 3px;
                }
            `}</style>
        </div>
    )
}
