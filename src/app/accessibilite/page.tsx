import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

export const metadata: Metadata = {
    title: 'Accessibilité | Otoktone',
    description:
        "Déclaration d'accessibilité du site Otoktone et état de l'évaluation selon le RGAA.",
    alternates: {
        canonical: '/accessibilite',
    },
};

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
