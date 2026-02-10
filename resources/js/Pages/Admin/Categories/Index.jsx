import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function AdminCategoriesIndex({ auth, categories, filters }) {
    // Garantir valores padrão seguros
    const safeCategories = categories && typeof categories === 'object' && categories.data ? categories : { data: [], total: 0, links: [] };
    const safeFilters = filters && typeof filters === 'object' ? filters : {};
    
    const [search, setSearch] = useState(String(safeFilters.search || ''));
    const [selectedActive, setSelectedActive] = useState(String(safeFilters.active || ''));
    const [selectedSort, setSelectedSort] = useState(String(safeFilters.sort || 'name'));
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = () => {
        router.get(route('admin.categories.index'), {
            search: search,
            active: selectedActive,
            sort: selectedSort,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setSearch('');
        setSelectedActive('');
        setSelectedSort('name');
        router.get(route('admin.categories.index'));
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters?.search) {
                applyFilters();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const hasActiveFilters = filters?.search || filters?.active || (filters?.sort && filters?.sort !== 'name');

    const deleteCategory = (category) => {
        if (category.products_count > 0) {
            alert('Não é possível excluir uma categoria com produtos associados.');
            return;
        }
        if (confirm(`Tem certeza que deseja excluir "${category.name}"?`)) {
            router.delete(route('admin.categories.destroy', category.id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Gerenciar Categorias
                    </h2>
                    <Link
                        href={route('admin.categories.create')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Nova Categoria
                    </Link>
                </div>
            }
        >
            <Head title="Categorias - Admin" />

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
                                    placeholder="Buscar categorias por nome ou descrição..."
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

                            <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-300 ${showFilters ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'}`}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={selectedActive}
                                        onChange={(e) => { setSelectedActive(e.target.value); setTimeout(applyFilters, 100); }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Todas</option>
                                        <option value="true">Ativas</option>
                                        <option value="false">Inativas</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ordenar</label>
                                    <select
                                        value={selectedSort}
                                        onChange={(e) => { setSelectedSort(e.target.value); setTimeout(applyFilters, 100); }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="name">Nome</option>
                                        <option value="products">Mais Produtos</option>
                                        <option value="newest">Mais Recentes</option>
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
                                    <span className="font-semibold">{safeCategories.total || 0}</span> {(safeCategories.total === 1) ? 'categoria encontrada' : 'categorias encontradas'}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Tabela */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            {safeCategories.data.length === 0 ? (
                                <div className="text-center py-12">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhuma categoria encontrada</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {hasActiveFilters ? 'Tente ajustar seus filtros' : 'Comece criando uma nova categoria'}
                                    </p>
                                    <div className="mt-6">
                                        {hasActiveFilters ? (
                                            <button
                                                onClick={clearFilters}
                                                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                            >
                                                Limpar Filtros
                                            </button>
                                        ) : (
                                            <Link
                                                href={route('admin.categories.create')}
                                                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                            >
                                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                </svg>
                                                Nova Categoria
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Categoria
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Slug
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Produtos
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Status
                                                </th>
                                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Ações
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {safeCategories.data.map((category) => (
                                                <tr key={category.id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4">
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {category.name}
                                                            </div>
                                                            {category.description && (
                                                                <div className="text-sm text-gray-500 line-clamp-1">
                                                                    {category.description}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {category.slug}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                            {category.products_count} {category.products_count === 1 ? 'produto' : 'produtos'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                            category.is_active 
                                                                ? 'bg-green-100 text-green-800' 
                                                                : 'bg-gray-100 text-gray-800'
                                                        }`}>
                                                            {category.is_active ? 'Ativa' : 'Inativa'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <Link
                                                            href={route('admin.categories.edit', category.id)}
                                                            className="text-blue-600 hover:text-blue-900 mr-4"
                                                        >
                                                            Editar
                                                        </Link>
                                                        <button
                                                            onClick={() => deleteCategory(category)}
                                                            className="text-red-600 hover:text-red-900"
                                                            disabled={category.products_count > 0}
                                                        >
                                                            Excluir
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {/* Paginação */}
                            {safeCategories.links && safeCategories.links.length > 3 && (
                                <div className="mt-6 flex justify-center">
                                    <nav className="inline-flex rounded-md shadow-sm -space-x-px">
                                        {safeCategories.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                className={`relative inline-flex items-center px-4 py-2 text-sm font-medium border ${
                                                    link.active
                                                        ? 'z-10 bg-blue-600 border-blue-600 text-white'
                                                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                                } ${!link.url && 'cursor-not-allowed opacity-50'} ${
                                                    index === 0 ? 'rounded-l-md' : ''
                                                } ${
                                                    index === safeCategories.links.length - 1 ? 'rounded-r-md' : ''
                                                }`}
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
