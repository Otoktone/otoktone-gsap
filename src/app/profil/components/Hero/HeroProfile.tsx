'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { fadeIn } from '@/app/utils/animation';
import styles from './HeroProfile.module.scss';

const HeroProfile = () => {
    const title = 'Otoktone';
    const subTitle = 'Alexandre Desmot';

    const backgroundRef = useRef<HTMLDivElement>(null);
    const h1Ref = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            fadeIn(backgroundRef.current, 0, 0.5, 1.6);
            fadeIn(h1Ref.current, 0, 0.65, 1.6);
        });

        return () => ctx.revert();
    }, []);

    return (
        <section id={styles.heroProfile}>
            <div className={styles.heroProfileContainer}>
                <div
                    ref={backgroundRef}
                    className={styles.heroBackground}
                    style={{ opacity: 0 }}
                    aria-hidden="true"
                ></div>
                <div className={styles.heroHeaderTitle}>
                    <h1 ref={h1Ref}>
                        <span className={styles.mainTitle}>{title}</span>
                        <span className={styles.subTitle}>{subTitle}</span>
                    </h1>
                </div>
            </div>
        </section>
    );
};

export default HeroProfile;
