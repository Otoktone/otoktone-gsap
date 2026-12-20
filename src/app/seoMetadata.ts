import type { Metadata } from 'next';

const SITE_URL = 'https://otoktone.fr';
const SHARE_IMAGE = '/preview.png';

export const createPageMetadata = (
    title: string,
    description: string,
    canonical: string,
): Metadata => ({
    title,
    description,
    alternates: {
        canonical,
    },
    openGraph: {
        title,
        description,
        url: new URL(canonical, SITE_URL).toString(),
        type: 'website',
        images: [
            {
                url: SHARE_IMAGE,
                width: 1200,
                height: 630,
                alt: 'Aperçu du site Otoktone | Alexandre Desmot | Développeur Web Vannes',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [SHARE_IMAGE],
    },
});
