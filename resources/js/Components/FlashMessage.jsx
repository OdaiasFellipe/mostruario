import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FlashMessage() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setMessage({
                type: flash.success ? 'success' : 'error',
                text: flash.success || flash.error
            });
            setVisible(true);

            const timer = setTimeout(() => {
                setVisible(false);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!visible || !message) return null;

    return (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
            <div className={`max-w-md rounded-2xl shadow-2xl p-6 border-2 backdrop-blur-sm ${
                message.type === 'success' 
                    ? 'bg-green-50/95 border-green-500 text-green-900'
                    : 'bg-red-50/95 border-red-500 text-red-900'
            }`}>
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        {message.type === 'success' ? (
                            <svg className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        ) : (
                            <svg className="h-7 w-7 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        )}
                    </div>
                    <div className="ml-4 flex-1">
                        <p className="text-sm font-bold">
                            {message.type === 'success' ? 'Sucesso!' : 'Erro!'}
                        </p>
                        <p className="mt-1 text-sm">
                            {message.text}
                        </p>
                    </div>
                    <button
                        onClick={() => setVisible(false)}
                        className={`ml-4 flex-shrink-0 inline-flex text-gray-400 hover:text-gray-500 focus:outline-none transition-colors ${
                            message.type === 'success' ? 'hover:text-green-700' : 'hover:text-red-700'
                        }`}
                    >
                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
