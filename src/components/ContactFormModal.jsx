import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { X, Send, Loader2 } from 'lucide-react'

export default function ContactFormModal({ isOpen, onClose }) {
    const formRef = useRef()
    const [isSending, setIsSending] = useState(false)
    const [status, setStatus] = useState(null) // 'success' or 'error'

    if (!isOpen) return null

    const sendEmail = (e) => {
        e.preventDefault()
        setIsSending(true)
        setStatus(null)

        // ✅ YOUR ACTUAL KEYS (Do not change these)
        const SERVICE_ID = "service_vzu7u8q"
        const TEMPLATE_ID = "template_25jecs7"
        const PUBLIC_KEY = "kBECWEXjOGXg0fC1U"

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
            .then((result) => {
                setIsSending(false)
                setStatus('success')
                e.target.reset() // Clear the form

                // Optional: Close modal automatically after 3 seconds on success
                setTimeout(() => {
                    setStatus(null)
                    onClose()
                }, 3000)
            }, (error) => {
                setIsSending(false)
                setStatus('error')
                console.log(error.text)
            })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg relative overflow-hidden animate-fade-in-up">

                {/* Header */}
                <div className="bg-orange-50 p-6 border-b border-orange-100 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-handwritten text-gray-800">Get in Touch</h2>
                        <p className="text-gray-500 text-xs mt-1">We'd love to hear from you!</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <X size={24} />
                    </button>
                </div>

                {/* Form Body */}
                <div className="p-6">
                    <form ref={formRef} onSubmit={sendEmail} className="space-y-4">

                        {/* Name - Updated to match {{name}} in your template */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="John Doe"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition"
                            />
                        </div>

                        {/* Email - Updated to match {{email}} in your template */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Your Email *</label>
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="john@example.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition"
                            />
                        </div>

                        {/* Subject - Updated to match {{title}} in your template */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <input
                                type="text"
                                name="title"
                                placeholder="How can we help you?"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition"
                            />
                        </div>

                        {/* Message - Matches {{message}} */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                            <textarea
                                name="message"
                                required
                                rows="4"
                                placeholder="Tell us what's on your mind..."
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition resize-none"
                            ></textarea>
                        </div>

                        {/* Status Messages */}
                        {status === 'success' && (
                            <p className="text-green-600 text-sm text-center bg-green-50 p-2 rounded">
                                Message sent successfully! We'll get back to you soon.
                            </p>
                        )}
                        {status === 'error' && (
                            <p className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                                Oops! Something went wrong. Please try again later.
                            </p>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSending}
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-md transition duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                        >
                            {isSending ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send className="w-5 h-5" />
                                    Send Message
                                </>
                            )}
                        </button>

                        <p className="text-xs text-gray-500 text-center">
                            * Required fields
                        </p>
                    </form>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
                    <p className="text-sm text-gray-600">
                        Or email us directly at{' '}
                        <a href="mailto:gbkapparels@gmail.com" className="text-orange-600 font-semibold hover:underline">
                            gbkapparels@gmail.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}
