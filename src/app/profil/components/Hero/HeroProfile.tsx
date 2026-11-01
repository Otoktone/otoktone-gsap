'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { fadeIn } from '@/app/utils/animation';
import styles from './HeroProfile.module.scss';

gsap.registerPlugin(ScrollTrigger);

const HeroProfile = () => {
    const title = 'Alexandre Desmot';
    const subTitle = 'Développeur web';

    const backgroundRef = useRef<HTMLDivElement>(null);
    const h1Ref = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            fadeIn(backgroundRef.current, 0, 0.5, 1.6);
            const mainTitle = h1Ref.current?.querySelector(
                `.${styles.mainTitle}`
            );
            const subTitle = h1Ref.current?.querySelector(
                `.${styles.subTitle}`
            );

            if (mainTitle && subTitle) {
                gsap.from(mainTitle, {
                    y: 35,
                    opacity: 0,
                    filter: 'blur(3px)',
                    duration: 1.2,
                    ease: 'power3.out',
                    delay: 0.15,
                });

                gsap.from(subTitle, {
                    y: 20,
                    opacity: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    delay: 0.45,
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section id={styles.heroProfile}>
            <div className={styles.heroProfileContainer}>
                <div
                    ref={backgroundRef}
                    className={styles.heroBackground}
                ></div>
                <h1 ref={h1Ref}>
                    <span className={styles.mainTitle}>{title}</span>
                    <span className={styles.subTitle}>{subTitle}</span>
                </h1>
            </div>
        </section>
    );
};

export default HeroProfile;
