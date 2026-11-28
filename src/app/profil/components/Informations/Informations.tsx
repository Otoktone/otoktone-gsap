'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { infoSections } from './sections';
import styles from './Informations.module.scss';

gsap.registerPlugin(ScrollTrigger);

const Informations = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const sectionsRef = useRef<HTMLDivElement[]>([]);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const resetAnimationStyles = () => {
            sectionsRef.current.forEach((section) => {
                section.style.removeProperty('opacity');
                section.style.removeProperty('transform');
            });
            container.classList.remove(styles.animated);
        };

        let responsiveContext: ReturnType<typeof gsap.matchMedia> | null = null;

        try {
            responsiveContext = gsap.matchMedia();
            responsiveContext.add(
                '(min-width: 992px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)',
                () => {
                    let animationContext: gsap.Context | null = null;

                    try {
                        const sections = sectionsRef.current.filter(Boolean);
                        const total = sections.length;

                        if (total < 2) return;

                        container.classList.add(styles.animated);
                        animationContext = gsap.context(() => {}, container);
                        animationContext.add(() => {
                            sections.forEach((section, i) => {
                                gsap.set(section, {
                                    opacity: i === 0 ? 1 : 0,
                                    y: i === 0 ? 0 : 40,
                                });
                            });

                            const tl = gsap.timeline({
                                scrollTrigger: {
                                    trigger: container,
                                    pin: true,
                                    pinSpacing: true,
                                    start: 'top top',
                                    end: () =>
                                        `+=${Math.round((total - 1) * window.innerHeight * 0.8)}`,
                                    scrub: 0.5,
                                    anticipatePin: 1,
                                },
                            });

                            sections.forEach((section, i) => {
                                if (i === 0) return;

                                const prev = sections[i - 1];
                                const offset = i - 1;

                                tl.to(
                                    prev,
                                    {
                                        opacity: 0,
                                        y: -40,
                                        duration: 0.4,
                                    },
                                    offset
                                );

                                tl.fromTo(
                                    section,
                                    { opacity: 0, y: 40 },
                                    { opacity: 1, y: 0, duration: 0.4 },
                                    offset + 0.3
                                );
                            });
                        });

                        return () => {
                            animationContext?.revert();
                            resetAnimationStyles();
                        };
                    } catch {
                        animationContext?.revert();
                        resetAnimationStyles();
                    }
                }
            );
        } catch {
            responsiveContext?.revert();
            resetAnimationStyles();
        }

        return () => {
            responsiveContext?.revert();
            resetAnimationStyles();
        };
    }, []);

    return (
        <div ref={containerRef} className={styles.informationsContainer}>
            <div className={styles.sectionsWrapper}>
                {infoSections.map((section, i) => (
                    <div
                        key={section.id}
                        className={styles.infoSection}
                        ref={(el) => {
                            if (el) sectionsRef.current[i] = el;
                        }}
                    >
                        <div className={styles.infoSectionHeader}>
                            <h2>{section.title}</h2>
                            <h3>{section.subtitle}</h3>
                        </div>
                        <div className={styles.infoSectionItems}>
                            {section.items.map((item, j) => (
                                <div key={j} className={styles.item}>
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Informations;
