import Hero from '@/app/components/Sections/Hero/Hero';
import Presentation from '@/app/components/Sections/Presentation/Presentation';
import Skills from '@/app/components/Sections/Skills/Skills';
import CTA from '@/app/components/CTA/CTA';
import Tech from '@/app/components/Sections/Tech/Tech';
import Profile from '@/app/components/Sections/Profile/Profile';
import Project from '@/app/components/Sections/Project/Project';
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
