import dynamic from 'next/dynamic';
import { createPageMetadata } from '@/app/seoMetadata';

export const metadata = createPageMetadata(
    'Otoktone | Alexandre Desmot | Portfolio de mes projets',
    "Découvrez le portfolio et les réalisations d'Alexandre Desmot, développeur web à Vannes",
    '/portfolio/',
);

const HeroPortfolio = dynamic(
    () => import('@/app/portfolio/components/Hero/HeroPortfolio')
);

const MainPortfolio = dynamic(
    () => import('@/app/portfolio/components/Main/Main')
);

const Portfolio = () => {
    return (
        <>
            <HeroPortfolio />
            <MainPortfolio />
        </>
    );
};

export default Portfolio;
