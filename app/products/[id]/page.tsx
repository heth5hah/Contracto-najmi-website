import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/lib/products";

export default function ProductDetailPage({
    params,
}: {
    params: { id: string };
}) {
    const product = getProductById(params.id);

    if (!product) {
        notFound();
    }

    return (
        <>
            {/* Breadcrumb */}
            <div className="pt-28 pb-6 bg-slate-50">
                <div className="container-custom">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Link href="/" className="hover:text-blue-600">
                            Home
                        </Link>
                        <span>/</span>
                        <Link href="/products" className="hover:text-blue-600">
                            Products
                        </Link>
                        <span>/</span>
                        <span className="text-slate-900 font-medium">{product.name}</span>
                    </div>
                </div>
            </div>

            {/* Product Detail */}
            <div className="py-16 bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Product Image */}
                        <div className="card p-12 flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-50">
                            <div className="text-9xl">
                                {product.category === "electrical"
                                    ? "⚡"
                                    : product.category === "hardware"
                                        ? "🔧"
                                        : "🏗️"}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
                                    {product.brand}
                                </span>
                                {!product.inStock && (
                                    <span className="text-sm font-semibold text-red-600 bg-red-50 px-4 py-2 rounded-full">
                                        Out of Stock
                                    </span>
                                )}
                            </div>

                            <h1 className="text-4xl font-bold text-slate-900 mb-4">
                                {product.name}
                            </h1>

                            <div className="flex items-center gap-2 mb-6">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-5 h-5 ${i < Math.floor(product.rating)
                                                    ? "text-yellow-400 fill-current"
                                                    : "text-slate-300 fill-current"
                                                }`}
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-slate-600 font-medium">
                                    {product.rating} / 5.0
                                </span>
                            </div>

                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                {product.description}
                            </p>

                            <div className="mb-8">
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-5xl font-bold text-slate-900">
                                        ₹{product.price}
                                    </span>
                                    <span className="text-slate-500 text-lg">/unit</span>
                                </div>
                                <p className="text-sm text-slate-500">
                                    Prices are subject to change. Contact us for bulk orders.
                                </p>
                            </div>

                            <div className="flex gap-4 mb-8">
                                <Link
                                    href="/contact"
                                    className="btn btn-primary flex-1 justify-center"
                                >
                                    Request Quote
                                </Link>
                                <Link
                                    href="/contact"
                                    className="btn btn-secondary flex-1 justify-center"
                                >
                                    Contact Sales
                                </Link>
                            </div>

                            {/* Specifications */}
                            {product.specifications && (
                                <div className="border-t pt-8">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                                        Specifications
                                    </h2>
                                    <div className="space-y-4">
                                        {Object.entries(product.specifications).map(
                                            ([key, value]) => (
                                                <div
                                                    key={key}
                                                    className="flex justify-between py-3 border-b border-slate-100"
                                                >
                                                    <span className="font-medium text-slate-700">
                                                        {key}
                                                    </span>
                                                    <span className="text-slate-900">{value}</span>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Back to Products */}
            <div className="py-12 bg-slate-50">
                <div className="container-custom text-center">
                    <Link
                        href="/products"
                        className="btn btn-secondary inline-flex"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 17l-5-5m0 0l5-5m-5 5h12"
                            />
                        </svg>
                        Back to Products
                    </Link>
                </div>
            </div>
        </>
    );
}
