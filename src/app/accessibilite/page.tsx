import dynamic from 'next/dynamic';
import { createPageMetadata } from '@/app/seoMetadata';

export const metadata = createPageMetadata(
    'Accessibilité | Otoktone',
    "Déclaration d'accessibilité du site Otoktone et état de l'évaluation selon le RGAA.",
    '/accessibilite/',
);

const HeroAccessibilite = dynamic(
    () => import('@/app/accessibilite/components/Hero/HeroAccessibilite')
);

const ContentAccessibilite = dynamic(
    () => import('@/app/accessibilite/components/Content/ContentAccessibilite')
);

const Accessibilite = () => {
    return (
        <>
            <HeroAccessibilite />
            <ContentAccessibilite />
        </>
    );
};

export default Accessibilite;
