"use client";

import { useLayoutEffect, useRef } from 'react';
import Navbar from '@/app/components/global/Navbar/Navbar';
import { fadeIn } from '@/app/utils/animation';
import styles from './Header.module.scss';

const Header = () => {
    const headerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        const tween = fadeIn(header, 0, 1, 1.5);
        return () => {
            tween?.kill();
        };
    }, []);

    return (
        <header ref={headerRef} id={styles.header} className={styles.header}>
            <Navbar />
        </header>
    );
};

export default Header;
