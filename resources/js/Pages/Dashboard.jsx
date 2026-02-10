import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-semibold mb-4">Bem-vindo ao Painel Administrativo!</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                <Link
                                    href={route('admin.products.index')}
                                    className="block p-6 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition"
                                >
                                    <div className="flex items-center">
                                        <div className="text-3xl mr-4">📦</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-blue-900">Produtos</h4>
                                            <p className="text-blue-700">Gerenciar produtos do mostruário</p>
                                        </div>
                                    </div>
                                </Link>

                                <Link
                                    href={route('admin.categories.index')}
                                    className="block p-6 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition"
                                >
                                    <div className="flex items-center">
                                        <div className="text-3xl mr-4">🗂️</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-green-900">Categorias</h4>
                                            <p className="text-green-700">Gerenciar categorias</p>
                                        </div>
                                    </div>
                                </Link>

                                <Link
                                    href={route('products.index')}
                                    className="block p-6 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition"
                                >
                                    <div className="flex items-center">
                                        <div className="text-3xl mr-4">🌐</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-purple-900">Ver Site Público</h4>
                                            <p className="text-purple-700">Visualizar mostruário público</p>
                                        </div>
                                    </div>
                                </Link>

                                <Link
                                    href={route('categories.index')}
                                    className="block p-6 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition"
                                >
                                    <div className="flex items-center">
                                        <div className="text-3xl mr-4">📑</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-orange-900">Categorias Públicas</h4>
                                            <p className="text-orange-700">Ver categorias no site</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
