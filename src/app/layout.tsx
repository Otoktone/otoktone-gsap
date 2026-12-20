import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
import { GoogleTagManager } from '@next/third-parties/google';
import { Geist, Geist_Mono, Ubuntu } from 'next/font/google';
import Intro from '@/app/components/global/Intro/Intro';
import Marquee from '@/app/components/global/Marquee/Marquee';
import ScrollUp from '@/app/components/global/ScrollUp/ScrollUp';

const Header = dynamic(() => import('@/app/components/global/Header/Header'));
const Footer = dynamic(() => import('@/app/components/global/Footer/Footer'));
const CookieBanner = dynamic(
    () => import('@/app/components/global/CookieBanner/CookieBanner')
);
import './styles/main.scss';

const GTM: string = 'GTM-KMBJZDN5';

const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': 'https://otoktone.fr/#website',
            name: 'Otoktone',
            alternateName: 'Otoktone - Alexandre Desmot',
            url: 'https://otoktone.fr/',
            description:
                "Otoktone est le portfolio d'Alexandre Desmot, présentant son profil, ses projets et ses compétences en conception et développement d'applications web.",
            inLanguage: 'fr-FR',
            image: 'https://otoktone.fr/preview.png',
            publisher: { '@id': 'https://otoktone.fr/#person' },
        },
        {
            '@type': 'Person',
            '@id': 'https://otoktone.fr/#person',
            name: 'Alexandre Desmot',
            alternateName: 'Otoktone',
            url: 'https://otoktone.fr/',
            jobTitle: "Concepteur Développeur d'Applications Web",
            image: 'https://otoktone.fr/otoktone_alexandre_profile.webp',
            knowsAbout: [
                'Conception et développement d’applications web',
                'JavaScript',
                'TypeScript',
                'React',
                'Next.js',
                'PHP',
                'Symfony',
                'WordPress',
                'GSAP',
            ],
            sameAs: [
                'https://github.com/Otoktone/',
                'https://fr.linkedin.com/in/alexandre-desmot-145a34182',
                'https://www.facebook.com/alexotoktone/',
                'https://www.instagram.com/otoktone.fr/',
                'https://x.com/otoktonefr',
            ],
        },
    ],
};

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
    display: 'swap',
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
    display: 'swap',
});

const ubuntu = Ubuntu({
    variable: '--font-ubuntu',
    subsets: ['latin'],
    weight: ['300', '400', '500', '700'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Otoktone | Alexandre Desmot | Développeur Web Vannes',
    description:
        "Alexandre Desmot | Développeur Web à Vannes. Conception, développement et intégration d'applications web. Création de sites et hébergement en France.",
    metadataBase: new URL('https://otoktone.fr'),
    alternates: {
        canonical: '/',
    },
    icons: {
        icon: { url: '/favicon.ico', type: 'image/x-icon' },
        apple: '/apple-touch-icon.png',
    },
    openGraph: {
        title: 'Otoktone | Alexandre Desmot | Développeur Web Vannes',
        description:
            "Alexandre Desmot | Développeur Web à Vannes. Conception, développement et intégration d'applications web. Création de sites et hébergement en France.",
        url: 'https://otoktone.fr',
        type: 'website',
        images: [
            {
                url: '/preview.png',
                width: 1200,
                height: 630,
                alt: 'Aperçu du site Otoktone | Alexandre Desmot | Développeur Web Vannes',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Otoktone | Alexandre Desmot | Développeur Web Vannes',
        description:
            "Alexandre Desmot | Développeur Web à Vannes. Conception, développement et intégration d'applications web. Création de sites et hébergement en France.",
        images: [
            {
                url: '/preview.png',
                width: 1200,
                height: 630,
                alt: 'Aperçu du site Otoktone | Alexandre Desmot | Développeur web Vannes',
            },
        ],
    },
    keywords: [
        'Otoktone',
        'Alexandre Desmot',
        'création site',
        'création site internet',
        'site internet',
        'développeur web',
        'Vannes',
        'Bretagne',
    ],
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${ubuntu.variable}`}
            >
                <a href="#main-content" className="skipLink">
                    Aller au contenu
                </a>
                <Intro />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(structuredData).replace(
                            /</g,
                            '\\u003c',
                        ),
                    }}
                />
                <Header />
                <main id="main-content" tabIndex={-1}>
                    {children}
                </main>
                <Marquee />
                <Footer />
                <CookieBanner />
                <ScrollUp />
                <GoogleTagManager gtmId={GTM} />
            </body>
        </html>
    );
}
