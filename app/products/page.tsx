import { getProducts, getBrands, getCategories } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";

export default async function ProductsPage() {
    // Fetch real data from Supabase
    const products = await getProducts({ limit: 50 });
    const brands = await getBrands();
    const categories = await getCategories();

    return (
        <>
            {/* Page Header */}
            <div className="page-header">
                <div className="container-custom relative z-10">
                    <h1 className="text-5xl font-bold mb-4">Our Products</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Browse our extensive catalog of electrical equipment and hardware solutions
                    </p>
                </div>
            </div>

            {/* Products Section */}
            <section className="py-20 bg-gradient-to-b from-slate-50 to-white relative min-h-screen">
                <div className="container-custom">
                    {/* Info Banner */}
                    <div className="glass-card p-6 mb-12 text-center">
                        <div className="flex items-center justify-center gap-3 mb-2">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                            <h2 className="text-2xl font-bold text-slate-900">
                                Download Our App to View Prices & Place Orders
                            </h2>
                        </div>
                        <p className="text-slate-600 mb-4">
                            Get access to exclusive pricing, easy ordering, and real-time order tracking
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="#download-app" className="btn-primary inline-flex">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                </svg>
                                App Store
                            </a>
                            <a href="#download-app" className="btn-primary inline-flex">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                </svg>
                                Google Play
                            </a>
                        </div>
                    </div>

                    {/* Categories Filter */}
                    {categories.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-semibold text-slate-900 mb-4">Browse by Category</h3>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/products"
                                    className="glass-card px-6 py-3 font-medium text-purple-600 hover-scale"
                                >
                                    All Products
                                </Link>
                                {categories.map((category) => (
                                    <a
                                        key={category.id}
                                        href="#download-app"
                                        className="glass-card px-6 py-3 font-medium text-slate-700 hover:text-purple-600 hover-scale"
                                    >
                                        {category.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Brands Filter */}
                    {brands.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-semibold text-slate-900 mb-4">Filter by Brand</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {brands.slice(0, 12).map((brand) => (
                                    <a
                                        key={brand.id}
                                        href="#download-app"
                                        className="glass-card p-4 flex items-center justify-center hover-scale group"
                                    >
                                        {brand.logo_url ? (
                                            <div className="relative w-full h-16">
                                                <Image
                                                    src={brand.logo_url}
                                                    alt={brand.name}
                                                    fill
                                                    className="object-contain filter grayscale group-hover:grayscale-0 transition-all"
                                                />
                                            </div>
                                        ) : (
                                            <span className="text-sm font-semibold text-slate-700 text-center">
                                                {brand.name}
                                            </span>
                                        )}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Products Grid */}
                    {products.length > 0 ? (
                        <>
                            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                                All Products ({products.length})
                            </h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {products.map((product: any) => (
                                    <a
                                        key={product.id}
                                        href="#download-app"
                                        className="card-glass group overflow-hidden"
                                    >
                                        {/* Product Image */}
                                        <div className="relative h-56 bg-gradient-to-br from-purple-100 to-blue-100 overflow-hidden">
                                            {product.photos && product.photos[0] ? (
                                                <Image
                                                    src={product.photos[0]}
                                                    alt={product.product_name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="flex items-center justify-center h-full text-7xl">
                                                    📦
                                                </div>
                                            )}

                                            {/* Category Badge */}
                                            {product.category && (
                                                <div className="absolute top-3 left-3">
                                                    <span className="glass-dark text-white text-xs font-semibold px-3 py-1 rounded-full">
                                                        {product.category}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Download App Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="text-center">
                                                    <svg className="w-12 h-12 text-white mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                    </svg>
                                                    <span className="text-white font-semibold">View in App</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-6">
                                            {/* Brand Badge */}
                                            {product.brands && (
                                                <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full inline-block mb-3">
                                                    {product.brands.name}
                                                </span>
                                            )}

                                            <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2 min-h-[3.5rem]">
                                                {product.product_name}
                                            </h3>

                                            {product.description && (
                                                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                                                    {product.description}
                                                </p>
                                            )}

                                            {/* Blurred Price with Download CTA */}
                                            <div className="relative mb-3">
                                                <div className="price-blur text-xl font-bold text-slate-900">
                                                    ₹{product.final_price || product.mrp || "999"}
                                                </div>
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <span className="text-xs font-semibold text-purple-600 bg-white/95 px-4 py-1.5 rounded-full shadow-lg border border-purple-200">
                                                        📱 Download App
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Stock Status */}
                                            {product.stock_status === 'out_of_stock' ? (
                                                <span className="inline-block text-xs font-semibold text-red-600 bg-red-50 px-3 py-1 rounded-full">
                                                    Out of Stock
                                                </span>
                                            ) : (
                                                <span className="inline-block text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                                    In Stock
                                                </span>
                                            )}

                                            {/* Unit */}
                                            {product.unit && (
                                                <span className="inline-block ml-2 text-xs text-slate-500">
                                                    per {product.unit}
                                                </span>
                                            )}
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <div className="text-6xl mb-4">📦</div>
                            <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                                No Products Found
                            </h3>
                            <p className="text-slate-600">
                                Please check back later or download our app for the full catalog
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Download App CTA */}
            <section id="download-app" className="py-20 gradient-animated relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-10 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float-slow"></div>
                </div>

                <div className="container-custom relative z-10 text-center text-white">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Get the Full Experience on Our App
                        </h2>
                        <p className="text-xl mb-8 text-white/90">
                            View prices, place orders, track deliveries, and get exclusive app-only deals
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="#"
                                className="btn-glass text-lg px-8 py-4 glow inline-flex items-center justify-center"
                            >
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                </svg>
                                Download on App Store
                            </a>
                            <a
                                href="#"
                                className="btn-glass text-lg px-8 py-4 glow inline-flex items-center justify-center"
                            >
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                </svg>
                                Get it on Google Play
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
