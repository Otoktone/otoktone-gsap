import dynamic from 'next/dynamic';
import { createPageMetadata } from '@/app/seoMetadata';

export const metadata = createPageMetadata(
    'Alexandre Desmot | Otoktone | Contact',
    'Contactez Alexandre Desmot, développeur web en Bretagne à Vannes et fondateur du site Otoktone',
    '/contact/',
);

const HeroContact = dynamic(
    () => import('@/app/contact/components/Hero/HeroContact')
);

const Informations = dynamic(
    () => import('@/app/contact/components/Informations/Informations')
);

const Contact = () => {
    return (
        <>
            <HeroContact />
            <Informations />
        </>
    );
};

export default Contact;
