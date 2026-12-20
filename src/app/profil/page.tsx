import dynamic from 'next/dynamic';
import { createPageMetadata } from '@/app/seoMetadata';

export const metadata = createPageMetadata(
    "Alexandre Desmot | Otoktone | Profil d'un développeur web",
    "Découvrir le profil d'Alexandre Desmot, développeur web et fondateur du site Otoktone.fr",
    '/profil/',
);

const HeroProfile = dynamic(
    () => import('@/app/profil/components/Hero/HeroProfile')
);

const InfoProfile = dynamic(
    () => import('@/app/profil/components/Informations/InfoProfile')
);

const Informations = dynamic(
    () => import('@/app/profil/components/Informations/Informations')
);

const Profile = () => {
    return (
        <>
            <HeroProfile />
            <InfoProfile />
            <Informations />
        </>
    );
};

export default Profile;
