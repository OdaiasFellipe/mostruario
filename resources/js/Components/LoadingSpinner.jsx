export default function LoadingSpinner({ size = 'md', className = '' }) {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
    };

    return (
        <div className={`inline-block ${sizes[size]} ${className}`}>
            <div className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 h-full w-full"></div>
        </div>
    );
}
