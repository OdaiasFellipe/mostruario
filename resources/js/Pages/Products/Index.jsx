import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function ProductsIndex({ products }) {
    return (
        <PublicLayout>
            <Head title="Produtos" />

            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-6 px-4 py-2 bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-sm rounded-full border border-blue-600/20">
                            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">✨ Produtos em Destaque</span>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
                            Nosso <span className="relative inline-block">
                                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Mostruário</span>
                                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                                    <path d="M0 4C50 2 150 2 200 4" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#3B82F6" />
                                            <stop offset="50%" stopColor="#9333EA" />
                                            <stop offset="100%" stopColor="#EC4899" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">Descubra uma coleção exclusiva de produtos e projetos incríveis</p>
                    </div>

                    {products.data.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500">Nenhum produto disponível no momento.</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products.data.map((product, index) => (
                                    <Link
                                        key={product.id}
                                        href={route('products.show', product.id)}
                                        className="group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-gray-100"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        {/* Gradient Overlay on Hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 transition-all duration-500 z-10 pointer-events-none"></div>
                                        <div className="relative aspect-w-16 aspect-h-9 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                                            {product.main_image ? (
                                                <>
                                                    <img
                                                        src={`/storage/${product.main_image}`}
                                                        alt={product.name}
                                                        className="w-full h-56 object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
                                                    />
                                                    {/* Shine Effect */}
                                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-transparent group-hover:via-white/20 transition-all duration-700 group-hover:translate-x-full -translate-x-full"></div>
                                                </>
                                            ) : (
                                                <div className="flex items-center justify-center h-56 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
                                                    <svg className="w-16 h-16 text-gray-400 group-hover:text-gray-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                            )}
                                            {product.is_featured && (
                                                <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-xs font-bold shadow-2xl backdrop-blur-sm border border-white/30 flex items-center space-x-1 animate-pulse">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <span>Destaque</span>
                                                </div>
                                            )}
                                            {/* Decorative Corner */}
                                            <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-blue-600/10 to-transparent group-hover:from-blue-600/20 transition-all duration-500"></div>
                                        </div>
                                        <div className="relative p-8 z-20">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="inline-flex items-center px-4 py-1.5 text-xs font-bold text-blue-600 bg-gradient-to-r from-blue-50 to-blue-100 rounded-full border border-blue-200/50 shadow-sm">
                                                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
                                                    {product.category?.name}
                                                </span>
                                            </div>
                                            <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300 leading-tight">
                                                {product.name}
                                            </h3>
                                            {product.description && (
                                                <p className="text-gray-600 line-clamp-2 mb-6 leading-relaxed">
                                                    {product.description}
                                                </p>
                                            )}
                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                {product.price && (
                                                    <div className="flex flex-col">
                                                        <span className="text-xs text-gray-500 mb-1">A partir de</span>
                                                        <span className="text-3xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                                            R$ {parseFloat(product.price).toFixed(2)}
                                                        </span>
                                                    </div>
                                                )}
                                                <div className="flex items-center text-blue-600 font-bold group-hover:translate-x-2 transition-transform duration-300">
                                                    <span className="mr-2">Explorar</span>
                                                    <svg className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {products.links && products.links.length > 3 && (
                                <div className="mt-12 flex justify-center">
                                    <nav className="inline-flex rounded-xl shadow-lg overflow-hidden">
                                        {products.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                className={`relative inline-flex items-center px-5 py-3 text-sm font-medium border-r border-gray-200 last:border-r-0 transition-all ${
                                                    link.active
                                                        ? 'z-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                                        : 'bg-white text-gray-700 hover:bg-gray-50'
                                                } ${!link.url && 'cursor-not-allowed opacity-50'}`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </PublicLayout>
    );
}
