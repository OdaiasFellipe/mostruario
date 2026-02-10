import LoadingSpinner from './LoadingSpinner';

export default function LoadingOverlay({ show = false, message = 'Carregando...' }) {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 shadow-2xl flex flex-col items-center space-y-4">
                <LoadingSpinner size="xl" />
                <p className="text-gray-700 font-medium text-lg">{message}</p>
            </div>
        </div>
    );
}
