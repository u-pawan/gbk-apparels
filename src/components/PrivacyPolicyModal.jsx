// src/components/PrivacyPolicyModal.jsx
import { X, Shield, Lock, Eye } from 'lucide-react'
import { useEffect } from 'react'

export default function PrivacyPolicyModal({ isOpen, onClose }) {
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md px-4">
            <div className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-200 flex flex-col">

                {/* Header */}
                <div className="shrink-0 px-8 py-6 bg-gradient-to-r from-orange-50 to-orange-100 border-b border-orange-200 relative">
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:scale-110 transition z-10"
                    >
                        <X className="w-5 h-5 text-gray-800" />
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="bg-orange-500 p-3 rounded-full">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-handwritten text-gray-800">Privacy Policy</h2>
                            <p className="text-sm text-gray-600">Last updated: December 4, 2025</p>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto px-8 py-6 text-gray-700">
                    <div className="space-y-6">
                        {/* Introduction */}
                        <section>
                            <p className="text-base leading-relaxed">
                                At <span className="font-bold text-orange-600">GBK Apparel</span>, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or use our services.
                            </p>
                        </section>

                        {/* Information We Collect */}
                        <section>
                            <div className="flex items-center gap-2 mb-3">
                                <Eye className="w-5 h-5 text-orange-500" />
                                <h3 className="text-xl font-handwritten text-gray-800">Information We Collect</h3>
                            </div>
                            <div className="pl-7 space-y-3">
                                <div>
                                    <h4 className="font-semibold text-gray-800 mb-1">Personal Information</h4>
                                    <p className="text-sm leading-relaxed">
                                        When you place an order, create an account, or contact us, we may collect your name, email address, phone number, shipping address, and payment information.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800 mb-1">Usage Data</h4>
                                    <p className="text-sm leading-relaxed">
                                        We automatically collect information about how you interact with our website, including IP address, browser type, pages visited, and time spent on pages.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* How We Use Your Information */}
                        <section>
                            <div className="flex items-center gap-2 mb-3">
                                <Lock className="w-5 h-5 text-orange-500" />
                                <h3 className="text-xl font-handwritten text-gray-800">How We Use Your Information</h3>
                            </div>
                            <div className="pl-7">
                                <ul className="list-disc list-inside space-y-2 text-sm">
                                    <li>Process and fulfill your orders</li>
                                    <li>Communicate with you about your purchases</li>
                                    <li>Send marketing communications (with your consent)</li>
                                    <li>Improve our website and services</li>
                                    <li>Prevent fraud and enhance security</li>
                                    <li>Comply with legal obligations</li>
                                </ul>
                            </div>
                        </section>

                        {/* Data Security */}
                        <section>
                            <h3 className="text-xl font-handwritten text-gray-800 mb-3">Data Security</h3>
                            <p className="text-sm leading-relaxed pl-7">
                                We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet is 100% secure.
                            </p>
                        </section>

                        {/* Sharing of Information */}
                        <section>
                            <h3 className="text-xl font-handwritten text-gray-800 mb-3">Sharing of Information</h3>
                            <p className="text-sm leading-relaxed pl-7 mb-2">
                                We do not sell your personal information. We may share your data with:
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-sm pl-14">
                                <li>Service providers who help us operate our business</li>
                                <li>Payment processors for secure transactions</li>
                                <li>Shipping partners for order delivery</li>
                                <li>Legal authorities when required by law</li>
                            </ul>
                        </section>

                        {/* Your Rights */}
                        <section>
                            <h3 className="text-xl font-handwritten text-gray-800 mb-3">Your Rights</h3>
                            <p className="text-sm leading-relaxed pl-7 mb-2">You have the right to:</p>
                            <ul className="list-disc list-inside space-y-1 text-sm pl-14">
                                <li>Access your personal data</li>
                                <li>Correct inaccurate information</li>
                                <li>Request deletion of your data</li>
                                <li>Opt-out of marketing communications</li>
                                <li>Withdraw consent at any time</li>
                            </ul>
                        </section>

                        {/* Cookies */}
                        <section>
                            <h3 className="text-xl font-handwritten text-gray-800 mb-3">Cookies</h3>
                            <p className="text-sm leading-relaxed pl-7">
                                We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can manage cookie preferences through your browser settings.
                            </p>
                        </section>

                        {/* Contact Us */}
                        <section className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                            <h3 className="text-lg font-handwritten text-gray-800 mb-2">Contact Us</h3>
                            <p className="text-sm leading-relaxed mb-2">
                                If you have any questions about this Privacy Policy or your personal data, please contact us:
                            </p>
                            <p className="text-sm">
                                <span className="font-semibold">Email:</span>{' '}
                                <a href="mailto:gbkapparels@gmail.com" className="text-orange-600 hover:underline">
                                    gbkapparels@gmail.com
                                </a>
                            </p>
                            <p className="text-sm">
                                <span className="font-semibold">General Inquiries:</span>{' '}
                                <a href="mailto:gbkapparels@gmail.com" className="text-orange-600 hover:underline">
                                    gbkapparels@gmail.com
                                </a>
                            </p>
                        </section>

                        {/* Changes to Policy */}
                        <section>
                            <h3 className="text-xl font-handwritten text-gray-800 mb-3">Changes to This Policy</h3>
                            <p className="text-sm leading-relaxed pl-7">
                                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
                            </p>
                        </section>
                    </div>
                </div>

                {/* Footer */}
                <div className="shrink-0 px-8 py-4 bg-gray-50 border-t border-gray-200 text-center">
                    <p className="text-xs text-gray-500">
                        By using our services, you agree to this Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    )
}
