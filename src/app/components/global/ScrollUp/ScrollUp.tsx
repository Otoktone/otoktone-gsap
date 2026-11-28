'use client';

import { useEffect, useState } from 'react';
import buttonStyles from '../ScrollButton.module.scss';
import styles from './ScrollUp.module.scss';

const SCROLL_THRESHOLD = 400;

const ScrollUp = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            const shouldShow = window.scrollY > SCROLL_THRESHOLD;
            setIsVisible((current) =>
                current === shouldShow ? current : shouldShow
            );
        };

        updateVisibility();
        window.addEventListener('scroll', updateVisibility, { passive: true });

        return () => {
            window.removeEventListener('scroll', updateVisibility);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            left: 0,
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth',
        });
    };

    return (
        <button
            type="button"
            className={`${buttonStyles.scrollButton} ${styles.scrollUp}`}
            aria-label="Revenir en haut de la page"
            onClick={scrollToTop}
            hidden={!isVisible}
        >
            <svg
                className={`${buttonStyles.scrollArrow} ${styles.scrollUpArrow}`}
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
            >
                <path d="M12 4v15m0 0 6-6m-6 6-6-6" />
            </svg>
        </button>
    );
};

export default ScrollUp;
