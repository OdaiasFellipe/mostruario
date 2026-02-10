import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function ProductShow({ product }) {
    return (
        <PublicLayout>
            <Head title={product.name} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href={route('products.index')}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 font-medium group"
                    >
                        <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Voltar para produtos
                    </Link>

                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                            {/* Image Section */}
                            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 lg:p-12">
                                {product.main_image ? (
                                    <div className="relative group">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                                        <img
                                            src={`/storage/${product.main_image}`}
                                            alt={product.name}
                                            className="relative w-full rounded-2xl shadow-xl"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl">
                                        <svg className="w-24 h-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                )}

                                {/* Additional Images */}
                                {product.images && product.images.length > 0 && (
                                    <div className="grid grid-cols-3 gap-4 mt-6">
                                        {product.images.map((image) => (
                                            <div key={image.id} className="relative group cursor-pointer">
                                                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-0 group-hover:opacity-50 transition duration-300"></div>
                                                <img
                                                    src={`/storage/${image.path}`}
                                                    alt={image.title || product.name}
                                                    className="relative w-full h-24 object-cover rounded-lg shadow-md hover:shadow-xl transition-shadow"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Details Section */}
                            <div className="p-8 lg:p-12">
                                <div className="inline-block px-4 py-1.5 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
                                    {product.category?.name}
                                </div>
                                
                                <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                                    {product.name}
                                </h1>

                                {product.price && (
                                    <div className="mb-8">
                                        <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                            R$ {parseFloat(product.price).toFixed(2)}
                                        </span>
                                    </div>
                                )}

                                {product.description && (
                                    <div className="mb-8 pb-8 border-b border-gray-200">
                                        <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                                            <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Descrição
                                        </h2>
                                        <p className="text-gray-700 leading-relaxed text-lg">
                                            {product.description}
                                        </p>
                                    </div>
                                )}

                                {product.details && (
                                    <div className="mb-8">
                                        <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                                            <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                            Detalhes
                                        </h2>
                                        <div className="text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl">
                                            {product.details}
                                        </div>
                                    </div>
                                )}

                                {product.url && (
                                    <div className="mt-8">
                                        <a
                                            href={product.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                        >
                                            Ver mais detalhes
                                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
