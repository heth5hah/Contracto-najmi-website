"use client";

import { useState } from "react";

export default function PoliciesPage() {
    const [activeTab, setActiveTab] = useState("pricing");

    const tabs = [
        { id: "pricing", label: "Pricing Policy" },
        { id: "shipping", label: "Shipping Policy" },
        { id: "terms", label: "Terms & Conditions" },
        { id: "privacy", label: "Privacy Policy" },
        { id: "refund", label: "Refund Policy" },
    ];

    return (
        <>
            {/* Page Header */}
            <div className="page-header">
                <div className="container-custom">
                    <h1 className="text-5xl font-bold mb-4">Policies</h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Our policies and terms of service
                    </p>
                </div>
            </div>

            {/* Policies Content */}
            <section className="py-20 bg-white">
                <div className="container-custom max-w-5xl">
                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-12 border-b">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3 font-medium transition-all border-b-2 ${activeTab === tab.id
                                        ? "border-blue-600 text-blue-600"
                                        : "border-transparent text-slate-600 hover:text-slate-900"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="prose prose-lg max-w-none">
                        {activeTab === "pricing" && (
                            <div id="pricing">
                                <h2>Pricing Policy</h2>
                                <p>
                                    At Contracto & Hardwares, we are committed to providing
                                    transparent and competitive pricing for all our products.
                                </p>
                                <h3>Price Display</h3>
                                <ul>
                                    <li>All prices are displayed in Indian Rupees (₹)</li>
                                    <li>Prices are inclusive of applicable taxes unless stated otherwise</li>
                                    <li>Product prices are subject to change without prior notice</li>
                                    <li>Bulk order discounts are available - contact us for quotes</li>
                                </ul>
                                <h3>Payment Terms</h3>
                                <ul>
                                    <li>Payment methods: Cash, Bank Transfer, Cheque, UPI</li>
                                    <li>Credit terms available for registered businesses</li>
                                    <li>Advance payment required for custom orders</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === "shipping" && (
                            <div id="shipping">
                                <h2>Shipping Policy</h2>
                                <p>
                                    We ensure timely and safe delivery of all products across
                                    Maharashtra and other parts of India.
                                </p>
                                <h3>Delivery Areas</h3>
                                <ul>
                                    <li>Local delivery within Kalyan and surrounding areas</li>
                                    <li>Pan-Maharashtra delivery available</li>
                                    <li>All-India shipping for bulk orders</li>
                                </ul>
                                <h3>Delivery Timeline</h3>
                                <ul>
                                    <li>Local orders: 1-2 business days</li>
                                    <li>Maharashtra: 3-5 business days</li>
                                    <li>Other states: 5-7 business days</li>
                                    <li>Custom orders: Timeline provided at order confirmation</li>
                                </ul>
                                <h3>Shipping Charges</h3>
                                <ul>
                                    <li>Free delivery for orders above ₹10,000 within Kalyan</li>
                                    <li>Standard shipping charges apply for other locations</li>
                                    <li>Charges calculated based on weight and distance</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === "terms" && (
                            <div id="terms">
                                <h2>Terms & Conditions</h2>
                                <p>
                                    By purchasing from Contracto & Hardwares, you agree to the
                                    following terms and conditions.
                                </p>
                                <h3>Product Information</h3>
                                <ul>
                                    <li>We strive to provide accurate product descriptions</li>
                                    <li>Product specifications may vary slightly from descriptions</li>
                                    <li>Images are for reference only; actual products may differ</li>
                                </ul>
                                <h3>Orders</h3>
                                <ul>
                                    <li>All orders are subject to product availability</li>
                                    <li>We reserve the right to refuse or cancel any order</li>
                                    <li>Order confirmation will be sent via email/SMS</li>
                                    <li>Bulk orders require advance notice</li>
                                </ul>
                                <h3>Warranty</h3>
                                <ul>
                                    <li>Manufacturer warranty applies to all products</li>
                                    <li>Warranty period varies by product category</li>
                                    <li>Warranty claims must be made with original invoice</li>
                                    <li>Damage due to misuse is not covered under warranty</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === "privacy" && (
                            <div id="privacy">
                                <h2>Privacy Policy</h2>
                                <p>
                                    We value your privacy and are committed to protecting your
                                    personal information.
                                </p>
                                <h3>Information Collection</h3>
                                <ul>
                                    <li>We collect name, email, phone, and address for orders</li>
                                    <li>Payment information is processed securely</li>
                                    <li>We may collect browsing data for website improvement</li>
                                </ul>
                                <h3>Use of Information</h3>
                                <ul>
                                    <li>To process and fulfill your orders</li>
                                    <li>To communicate about orders and products</li>
                                    <li>To improve our services and customer experience</li>
                                    <li>To send promotional offers (with your consent)</li>
                                </ul>
                                <h3>Data Protection</h3>
                                <ul>
                                    <li>We use industry-standard security measures</li>
                                    <li>Your data is never sold to third parties</li>
                                    <li>You can request data deletion at any time</li>
                                    <li>We comply with Indian data protection laws</li>
                                </ul>
                                <h3>Cookies</h3>
                                <ul>
                                    <li>We use cookies to enhance user experience</li>
                                    <li>You can disable cookies in your browser settings</li>
                                    <li>Some features may not work without cookies</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === "refund" && (
                            <div id="refund">
                                <h2>Refund Policy</h2>
                                <p>
                                    We want you to be completely satisfied with your purchase.
                                </p>
                                <h3>Return Eligibility</h3>
                                <ul>
                                    <li>Products can be returned within 7 days of delivery</li>
                                    <li>Items must be unused and in original packaging</li>
                                    <li>Original invoice must be presented</li>
                                    <li>Custom-made products are not eligible for return</li>
                                </ul>
                                <h3>Refund Process</h3>
                                <ul>
                                    <li>Contact us within 7 days to initiate return</li>
                                    <li>Product will be inspected upon return</li>
                                    <li>Refund processed within 7-10 business days</li>
                                    <li>Refund will be credited to original payment method</li>
                                </ul>
                                <h3>Damaged Products</h3>
                                <ul>
                                    <li>Report damaged products within 24 hours of delivery</li>
                                    <li>Provide photos of damaged items</li>
                                    <li>Replacement or refund will be provided</li>
                                    <li>Return shipping costs covered by us</li>
                                </ul>
                                <h3>Non-Refundable Items</h3>
                                <ul>
                                    <li>Custom-made or personalized products</li>
                                    <li>Electrical items that have been installed</li>
                                    <li>Products damaged due to misuse</li>
                                    <li>Items without original packaging</li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
