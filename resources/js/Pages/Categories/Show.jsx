import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { useState, useEffect } from 'react';

export default function CategoryShow({ category, products, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [selectedSort, setSelectedSort] = useState(filters?.sort || 'order');

    const handleSearch = (e) => {
        e.preventDefault();
        applyFilters();
    };

    const applyFilters = () => {
        router.get(route('categories.show', category.id), {
            search: search,
            sort: selectedSort,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setSearch('');
        setSelectedSort('order');
        router.get(route('categories.show', category.id));
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters?.search) {
                applyFilters();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const hasActiveFilters = filters?.search || (filters?.sort && filters?.sort !== 'order');

    return (
        <PublicLayout>
            <Head title={category.name} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href={route('categories.index')}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 font-medium group"
                    >
                        <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Voltar para categorias
                    </Link>

                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 mb-12 text-white shadow-2xl">
                        <div className="flex items-center mb-4">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-3xl font-bold mr-4">
                                {category.name.charAt(0)}
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-extrabold">{category.name}</h1>
                                <p className="text-blue-100 mt-2">{products.total} {products.total === 1 ? 'produto' : 'produtos'} nesta categoria</p>
                            </div>
                        </div>
                        {category.description && (
                            <p className="text-xl text-blue-50 max-w-3xl">{category.description}</p>
                        )}
                    </div>

                    {/* Busca e Filtros */}
                    <div className="mb-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-gray-100">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                            {/* Campo de Busca */}
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Buscar produtos nesta categoria..."
                                    className="w-full px-6 py-3 pl-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                />
                                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            {/* Ordenação */}
                            <select
                                value={selectedSort}
                                onChange={(e) => { setSelectedSort(e.target.value); setTimeout(applyFilters, 100); }}
                                className="px-6 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                            >
                                <option value="order">Padrão</option>
                                <option value="newest">Mais Recentes</option>
                                <option value="name">Nome (A-Z)</option>
                                <option value="price_asc">Menor Preço</option>
                                <option value="price_desc">Maior Preço</option>
                            </select>

                            {/* Botão Limpar */}
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all flex items-center space-x-2"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <span>Limpar</span>
                                </button>
                            )}
                        </form>
                    </div>

                    {/* Contador de Resultados */}
                    {hasActiveFilters && products.data.length > 0 && (
                        <div className="mb-6">
                            <p className="text-gray-600">
                                <span className="font-bold text-gray-900">{products.total}</span> {products.total === 1 ? 'produto encontrado' : 'produtos encontrados'}
                            </p>
                        </div>
                    )}

                    {products.data.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                                <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                {hasActiveFilters ? 'Nenhum produto encontrado' : 'Nenhum produto ainda'}
                            </h3>
                            <p className="text-gray-500 mb-8">
                                {hasActiveFilters ? 'Tente ajustar seus filtros de busca' : 'Esta categoria ainda não possui produtos cadastrados.'}
                            </p>
                            {hasActiveFilters ? (
                                <button
                                    onClick={clearFilters}
                                    className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all space-x-2"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <span>Limpar Filtros</span>
                                </button>
                            ) : (
                                <Link
                                    href={route('categories.index')}
                                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                                >
                                    Ver outras categorias
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products.data.map((product) => (
                                    <Link
                                        key={product.id}
                                        href={route('products.show', product.id)}
                                        className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                                    >
                                        <div className="relative aspect-w-16 aspect-h-9 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                                            {product.main_image ? (
                                                <img
                                                    src={`/storage/${product.main_image}`}
                                                    alt={product.name}
                                                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="flex items-center justify-center h-56 bg-gradient-to-br from-gray-300 to-gray-400">
                                                    <svg className="w-16 h-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                            )}
                                            {product.is_featured && (
                                                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                                    ⭐ Destaque
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                                {product.name}
                                            </h3>
                                            {product.description && (
                                                <p className="text-gray-600 line-clamp-2 mb-4">
                                                    {product.description}
                                                </p>
                                            )}
                                            <div className="flex items-center justify-between">
                                                {product.price && (
                                                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                                        R$ {parseFloat(product.price).toFixed(2)}
                                                    </span>
                                                )}
                                                <span className="text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
                                                    Ver mais →
                                                </span>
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
