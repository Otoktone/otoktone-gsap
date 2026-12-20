import dynamic from 'next/dynamic';
import { createPageMetadata } from '@/app/seoMetadata';

export const metadata = createPageMetadata(
    'Mentions légales | Otoktone',
    'Alexandre Desmot | Otoktone - Mentions légales',
    '/mentions/',
);

const HeroMentions = dynamic(
    () => import('@/app/mentions/components/Hero/HeroMentions')
);

const ContentMentions = dynamic(
    () => import('@/app/mentions/components/Content/ContentMentions')
);

const Mentions = () => {
    return (
        <>
            <HeroMentions />
            <ContentMentions />
        </>
    );
};

export default Mentions;
