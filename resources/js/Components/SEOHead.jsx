import { Head } from '@inertiajs/react';

export default function SEOHead({ 
    title = 'Mostruário', 
    description = 'Sistema de portfólio e showcase profissional',
    keywords = 'portfolio, showcase, produtos, serviços',
    ogImage = '/images/og-default.jpg',
    ogType = 'website'
}) {
    const fullTitle = title === 'Mostruário' ? title : `${title} | Mostruário`;
    const appUrl = window.location.origin;
    const currentUrl = window.location.href;

    return (
        <Head>
            {/* Basic Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content="Mostruário" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            
            {/* Open Graph / Facebook */}
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={currentUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={`${appUrl}${ogImage}`} />
            <meta property="og:site_name" content="Mostruário" />
            
            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={currentUrl} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={`${appUrl}${ogImage}`} />
            
            {/* Additional SEO */}
            <meta name="robots" content="index, follow" />
            <meta name="language" content="Portuguese" />
            <meta name="revisit-after" content="7 days" />
            <link rel="canonical" href={currentUrl} />
        </Head>
    );
}
