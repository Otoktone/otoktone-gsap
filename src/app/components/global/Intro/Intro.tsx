'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Intro.module.scss';

const INTRO_SESSION_KEY = 'otoktone-intro-played';
const INTRO_TEXT = 'OTOKTONE';
const TYPE_DELAY = 0.115;

const Intro = () => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);
    const cursorRef = useRef<HTMLSpanElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useLayoutEffect(() => {
        if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true') {
            setIsVisible(false);
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const ctx = gsap.context(() => {
            if (prefersReducedMotion) {
                if (textRef.current) {
                    textRef.current.textContent = INTRO_TEXT;
                }

                gsap.to(overlayRef.current, {
                    autoAlpha: 0,
                    duration: 0.2,
                    ease: 'power1.out',
                    onComplete: () => {
                        window.sessionStorage.setItem(
                            INTRO_SESSION_KEY,
                            'true'
                        );
                        setIsVisible(false);
                    },
                });
                return;
            }

            const typingState = { characters: 0 };
            const cursorBlink = gsap.fromTo(
                cursorRef.current,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.45,
                    ease: 'steps(1)',
                    repeat: -1,
                    yoyo: true,
                }
            );
            const timeline = gsap.timeline({
                onComplete: () => {
                    window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
                    setIsVisible(false);
                },
            });

            timeline
                .to(typingState, {
                    characters: INTRO_TEXT.length,
                    duration: INTRO_TEXT.length * TYPE_DELAY,
                    snap: { characters: 1 },
                    ease: 'none',
                    onUpdate: () => {
                        if (textRef.current) {
                            textRef.current.textContent = INTRO_TEXT.slice(
                                0,
                                typingState.characters
                            );
                        }
                    },
                })
                .call(() => {
                    cursorBlink.pause();
                    gsap.set(cursorRef.current, { opacity: 1 });
                })
                .to({}, { duration: 0.55 })
                .to(overlayRef.current, {
                    autoAlpha: 0,
                    duration: 0.8,
                    ease: 'power1.inOut',
                });
        }, overlayRef);

        return () => ctx.revert();
    }, []);

    if (!isVisible) return null;

    return (
        <div ref={overlayRef} className={styles.intro} aria-hidden="true">
            <div className={styles.introTitle}>
                <span ref={textRef} className={styles.typedText} />
                <span ref={cursorRef} className={styles.cursor} />
            </div>
        </div>
    );
};

export default Intro;
