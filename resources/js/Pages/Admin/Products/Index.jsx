import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import LoadingSpinner from '@/Components/LoadingSpinner';

export default function AdminProductsIndex({ auth, products, categories, filters }) {
    // Garantir valores padrão seguros
    const safeProducts = products && typeof products === 'object' && products.data ? products : { data: [], total: 0, links: [] };
    const safeCategories = Array.isArray(categories) ? categories : [];
    const safeFilters = filters && typeof filters === 'object' ? filters : {};
    
    const [search, setSearch] = useState(String(safeFilters.search || ''));
    const [selectedCategory, setSelectedCategory] = useState(String(safeFilters.category || ''));
    const [selectedStatus, setSelectedStatus] = useState(String(safeFilters.status || ''));
    const [selectedFeatured, setSelectedFeatured] = useState(String(safeFilters.featured || ''));
    const [selectedSort, setSelectedSort] = useState(String(safeFilters.sort || 'order'));
    const [showFilters, setShowFilters] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const applyFilters = () => {
        router.get(route('admin.products.index'), {
            search: search,
            category: selectedCategory,
            status: selectedStatus,
            featured: selectedFeatured,
            sort: selectedSort,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setSearch('');
        setSelectedCategory('');
        setSelectedStatus('');
        setSelectedFeatured('');
        setSelectedSort('order');
        router.get(route('admin.products.index'));
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters?.search) {
                applyFilters();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const hasActiveFilters = filters?.search || filters?.category || filters?.status || filters?.featured || (filters?.sort && filters?.sort !== 'order');

    const deleteProduct = (product) => {
        if (confirm(`Tem certeza que deseja excluir "${product.name}"?`)) {
            setDeletingId(product.id);
            router.delete(route('admin.products.destroy', product.id), {
                onFinish: () => setDeletingId(null),
            });
        }
    };

    const statusColors = {
        draft: 'bg-gray-100 text-gray-800',
        published: 'bg-green-100 text-green-800',
        archived: 'bg-red-100 text-red-800',
    };

    const statusLabels = {
        draft: 'Rascunho',
        published: 'Publicado',
        archived: 'Arquivado',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Gerenciar Produtos
                    </h2>
                    <Link
                        href={route('admin.products.create')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Novo Produto
                    </Link>
                </div>
            }
        >
            <Head title="Produtos - Admin" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Busca e Filtros */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
                        <div className="p-6">
                            <div className="mb-4">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Buscar produtos por nome ou descrição..."
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors mb-4"
                            >
                                <svg className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                                <span>{showFilters ? 'Ocultar' : 'Mostrar'} Filtros</span>
                                {hasActiveFilters && (
                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">Ativos</span>
                                )}
                            </button>

                            <div className={`grid grid-cols-1 md:grid-cols-5 gap-4 transition-all duration-300 ${showFilters ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'}`}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => { setSelectedCategory(e.target.value); setTimeout(applyFilters, 100); }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Todas</option>
                                        {safeCategories.map(category => (
                                            <option key={category.id} value={category.id}>{category.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={selectedStatus}
                                        onChange={(e) => { setSelectedStatus(e.target.value); setTimeout(applyFilters, 100); }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Todos</option>
                                        <option value="published">Publicado</option>
                                        <option value="draft">Rascunho</option>
                                        <option value="archived">Arquivado</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Destaque</label>
                                    <select
                                        value={selectedFeatured}
                                        onChange={(e) => { setSelectedFeatured(e.target.value); setTimeout(applyFilters, 100); }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Todos</option>
                                        <option value="true">Sim</option>
                                        <option value="false">Não</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ordenar</label>
                                    <select
                                        value={selectedSort}
                                        onChange={(e) => { setSelectedSort(e.target.value); setTimeout(applyFilters, 100); }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="order">Padrão</option>
                                        <option value="newest">Mais Recentes</option>
                                        <option value="name">Nome</option>
                                        <option value="price_asc">Menor Preço</option>
                                        <option value="price_desc">Maior Preço</option>
                                    </select>
                                </div>

                                <div className="flex items-end">
                                    <button
                                        onClick={clearFilters}
                                        className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
                                    >
                                        Limpar
                                    </button>
                                </div>
                            </div>

                            {hasActiveFilters && (
                                <div className="mt-4 text-sm text-gray-600">
                                    <span className="font-semibold">{safeProducts.total || 0}</span> {(safeProducts.total === 1) ? 'produto encontrado' : 'produtos encontrados'}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Produto
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Categoria
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Preço
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Destaque
                                            </th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Ações
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {safeProducts.data.map((product) => (
                                            <tr key={product.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        {product.main_image && (
                                                            <img
                                                                src={`/storage/${product.main_image}`}
                                                                alt={product.name}
                                                                className="h-10 w-10 rounded object-cover mr-3"
                                                            />
                                                        )}
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {product.name}
                                                            </div>
                                                            <div className="text-sm text-gray-500">
                                                                {product.slug}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">
                                                        {product.category?.name}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">
                                                        {product.price ? `R$ ${parseFloat(product.price).toFixed(2)}` : '-'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[product.status]}`}>
                                                        {statusLabels[product.status]}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {product.is_featured ? '⭐' : '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <Link
                                                        href={route('admin.products.edit', product.id)}
                                                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                                                    >
                                                        Editar
                                                    </Link>
                                                    <button
                                                        onClick={() => deleteProduct(product)}
                                                        disabled={deletingId === product.id}
                                                        className="text-red-600 hover:text-red-900 disabled:opacity-50 flex items-center"
                                                    >
                                                        {deletingId === product.id && <LoadingSpinner size="sm" className="mr-1" />}
                                                        {deletingId === product.id ? 'Excluindo...' : 'Excluir'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {safeProducts.links && safeProducts.links.length > 3 && (
                                <div className="mt-6 flex justify-center">
                                    <nav className="inline-flex rounded-md shadow-sm -space-x-px">
                                        {safeProducts.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                    link.active
                                                        ? 'z-10 bg-blue-600 border-blue-600 text-white'
                                                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                                } ${!link.url && 'cursor-not-allowed opacity-50'}`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
