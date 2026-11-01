'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { fadeIn, prefersReducedMotion } from '@/app/utils/animation';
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
            fadeIn(h1Ref.current, 0, 0.65, 1.6);

            if (
                !prefersReducedMotion() &&
                backgroundRef.current &&
                h1Ref.current
            ) {
                gsap.to(h1Ref.current, {
                    yPercent: 200,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: backgroundRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    },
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
