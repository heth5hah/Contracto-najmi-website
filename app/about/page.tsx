export default function AboutPage() {
    return (
        <>
            {/* Page Header */}
            <div className="page-header">
                <div className="container-custom">
                    <h1 className="text-5xl font-bold mb-4">About Contracto</h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Leading the electrical and hardware industry in India since 1987
                    </p>
                </div>
            </div>

            {/* Company Story */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">
                            Our Story
                        </h2>
                        <div className="prose prose-lg max-w-none text-slate-600 space-y-6">
                            <p className="text-xl leading-relaxed">
                                Established in 1987, Contracto & Hardwares Private Limited has
                                been at the forefront of supplying premium
                                electrical equipment, hardware, and construction materials across
                                Maharashtra and beyond.
                            </p>
                            <p className="leading-relaxed">
                                What started as a small workshop in Kalyan has grown into an ISO
                                certified quality, serving thousands of
                                contractors, builders, and businesses. Our commitment to quality,
                                innovation, and customer satisfaction has remained unwavering
                                throughout our 35+ year journey.
                            </p>
                            <p className="leading-relaxed">
                                Today, we proudly manufacture a comprehensive range of electrical
                                equipment and hardware solutions, all designed to meet the
                                highest Indian and international standards. Our products are
                                trusted by professionals across the construction and electrical
                                industries.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-slate-50">
                <div className="container-custom">
                    <h2 className="section-title">Our Values</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Quality First",
                                description:
                                    "Every product undergoes rigorous quality checks to ensure it meets our high standards and industry certifications.",
                                icon: "🏆",
                            },
                            {
                                title: "Customer Focus",
                                description:
                                    "We listen to our customers and continuously improve our products and services based on their feedback.",
                                icon: "🤝",
                            },
                            {
                                title: "Innovation",
                                description:
                                    "Constantly evolving our processes and product designs to stay ahead in the industry.",
                                icon: "💡",
                            },
                        ].map((value, index) => (
                            <div key={index} className="card p-8 text-center">
                                <div className="text-6xl mb-6">{value.icon}</div>
                                <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                                    {value.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <h2 className="section-title">Certifications & Standards</h2>
                    <div className="max-w-3xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                "ISO 9001:2015 Certified",
                                "ISI Marked Products",
                                "BIS Approved",
                                "Quality Management System",
                            ].map((cert, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 p-6 bg-slate-50 rounded-lg"
                                >
                                    <svg
                                        className="w-8 h-8 text-green-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                    <span className="text-lg font-semibold text-slate-900">
                                        {cert}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Location */}
            <section className="py-20 bg-slate-50">
                <div className="container-custom">
                    <h2 className="section-title">Our Facility</h2>
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-xl text-slate-600 mb-8">
                            Our state-of-the-art facility is located in Kalyan,
                            Maharashtra, strategically positioned to serve customers across
                            India.
                        </p>
                        <div className="card p-8">
                            <div className="flex items-start gap-4 text-left">
                                <svg
                                    className="w-8 h-8 text-blue-600 mt-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                                        Contracto & Hardwares Private Limited
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        Sugsa Manzi Dr Ambedkar Rd
                                        <br />
                                        Shivaji Chowk, Kalyan
                                        <br />
                                        Maharashtra, India - 421301
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
