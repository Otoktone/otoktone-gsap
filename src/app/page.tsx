import Hero from '@/app/components/sections/Hero/Hero';
import Presentation from '@/app/components/sections/Presentation/Presentation';
import Skills from '@/app/components/sections/Skills/Skills';
import CTA from '@/app/components/global/CTA/CTA';
import Tech from '@/app/components/sections/Tech/Tech';
import Profile from '@/app/components/sections/Profile/Profile';
import Project from '@/app/components/sections/Project/Project';
import styles from './page.module.scss';

const Home = () => {
    return (
        <>
            <Hero />
            <Presentation />
            <Skills />
            <div className={styles.homeCta}>
                <CTA href="/profil/">Découvrir mon profil</CTA>
            </div>
            <Tech />
            <Profile />
            <div className={styles.homeCta}>
                <CTA href="/profil/">En savoir plus sur moi</CTA>
            </div>
            <Project />
            <div className={styles.homeCta}>
                <CTA href="/portfolio/">Voir tous les projets</CTA>
            </div>
        </>
    );
};

export default Home;
