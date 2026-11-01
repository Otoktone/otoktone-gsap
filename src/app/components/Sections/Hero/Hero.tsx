'use client';

import { useLayoutEffect, useRef } from 'react';
import { fadeIn } from '@/app/utils/animation';
import styles from './Hero.module.scss';

const Hero = () => {
    const title = 'Otoktone';
    const subTitle = "Conception et développement d'applications web";
    const backgroundRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const tween = fadeIn(backgroundRef.current, 0, 0.75, 1.8);
        return () => {
            tween?.kill();
        };
    }, []);

    return (
        <section id={styles.hero}>
            <div className={styles.heroHeaderContainer}>
                <div
                    ref={backgroundRef}
                    className={styles.heroBackground}
                    aria-hidden="true"
                />
                <div className={styles.heroHeaderTitle}>
                    <h1>
                        <span className={styles.mainTitle}>{title}</span>
                        <span className={styles.subTitle}>{subTitle}</span>
                    </h1>
                </div>
            </div>
        </section>
    );
};

export default Hero;
