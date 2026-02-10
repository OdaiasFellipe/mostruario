import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function CategoriesIndex({ categories }) {
    return (
        <PublicLayout>
            <Head title="Categorias" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                            Explore por <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Categorias</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Navegue pelos nossos produtos organizados por categoria</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                href={route('categories.show', category.id)}
                                className="group relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-bl-full opacity-50 group-hover:opacity-75 transition-opacity"></div>
                                
                                <div className="relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                            {category.name.charAt(0)}
                                        </div>
                                        <div className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                            {category.products_count} {category.products_count === 1 ? 'item' : 'itens'}
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                        {category.name}
                                    </h3>
                                    
                                    {category.description && (
                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {category.description}
                                        </p>
                                    )}
                                    
                                    <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform">
                                        Explorar categoria
                                        <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
