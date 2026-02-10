import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function PublicLayout({ children }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled 
                    ? 'bg-white/95 backdrop-blur-lg shadow-xl' 
                    : 'bg-white/80 backdrop-blur-sm shadow-lg'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <Link href="/" className="flex items-center group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                                <div className="relative px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                                    <span className="text-2xl font-black text-white tracking-tight">Mostruário</span>
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex md:items-center md:space-x-2">
                            <Link
                                href="/"
                                className="px-5 py-2.5 text-gray-700 hover:text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all"
                            >
                                Início
                            </Link>
                            <Link
                                href={route('products.index')}
                                className="px-5 py-2.5 text-gray-700 hover:text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all"
                            >
                                Produtos
                            </Link>
                            <Link
                                href={route('categories.index')}
                                className="px-5 py-2.5 text-gray-700 hover:text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all"
                            >
                                Categorias
                            </Link>
                            <Link
                                href={route('login')}
                                className="ml-4 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Admin
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="px-4 pt-2 pb-6 bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-xl">
                        <div className="space-y-2">
                            <Link
                                href="/"
                                className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl font-semibold transition-all"
                            >
                                Início
                            </Link>
                            <Link
                                href={route('products.index')}
                                className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl font-semibold transition-all"
                            >
                                Produtos
                            </Link>
                            <Link
                                href={route('categories.index')}
                                className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl font-semibold transition-all"
                            >
                                Categorias
                            </Link>
                            <Link
                                href={route('login')}
                                className="block px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-center shadow-lg"
                            >
                                Admin
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Spacer for fixed nav */}
            <div className="h-20"></div>

            {/* Main Content */}
            <main>{children}</main>

            {/* Footer */}
            <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white mt-20 overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="md:col-span-2">
                            <div className="inline-block mb-6">
                                <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                                    <span className="text-2xl font-black text-white">Mostruário</span>
                                </div>
                            </div>
                            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                                Showcase de produtos e projetos extraordinários. Transforme sua visão em realidade.
                            </p>
                            <div className="flex space-x-4 mt-6">
                                <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all hover:scale-110">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                                </a>
                                <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all hover:scale-110">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                </a>
                                <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all hover:scale-110">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-black text-lg mb-6 text-white">Links Rápidos</h4>
                            <ul className="space-y-3">
                                <li>
                                    <Link href={route('products.index')} className="text-gray-400 hover:text-white transition-colors flex items-center group">
                                        <svg className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                        Produtos
                                    </Link>
                                </li>
                                <li>
                                    <Link href={route('categories.index')} className="text-gray-400 hover:text-white transition-colors flex items-center group">
                                        <svg className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                        Categorias
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-black text-lg mb-6 text-white">Contato</h4>
                            <div className="space-y-3 text-gray-400">
                                <p className="flex items-center">
                                    <svg className="w-5 h-5 mr-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    contato@mostruario.com
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 pt-8 text-center">
                        <p className="text-gray-400">&copy; {new Date().getFullYear()} <span className="font-bold text-white">Mostruário</span>. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
