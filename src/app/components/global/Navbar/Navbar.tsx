'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { animateLinks } from '@/app/utils/animation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.scss';

const Navbar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const linksRef = useRef<HTMLLIElement[]>([]);
    const burgerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        return animateLinks(linksRef);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <nav
            className={styles.navbar}
            aria-label="Navigation principale"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && isOpen) {
                    closeMenu();
                    burgerRef.current?.focus();
                }
            }}
        >
            <div className={styles.navbarContainer}>
                <div className={styles.logo}>
                    <Link href={'/'}>Otoktone</Link>
                </div>
                <div
                    className={`${styles.menuContainer} ${
                        isOpen ? styles.active : ''
                    }`}
                >
                    <button
                        ref={burgerRef}
                        type="button"
                        className={`${styles.burger} ${
                            isOpen ? styles.active : ''
                        }`}
                        aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                        aria-expanded={isOpen}
                        aria-controls="primary-navigation"
                        onClick={toggleMenu}
                    >
                        <svg
                            className={`${styles.ham} ${
                                isOpen ? styles.active : ''
                            }`}
                            viewBox="0 0 100 100"
                            width="80"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <path
                                className={`${styles.line} ${styles.top}`}
                                d="m 30,33 h 40 c 0,0 9.044436,-0.654587 9.044436,-8.508902 0,-7.854315 -8.024349,-11.958003 -14.89975,-10.85914 -6.875401,1.098863 -13.637059,4.171617 -13.637059,16.368042 v 40"
                            />
                            <path
                                className={`${styles.line} ${styles.middle}`}
                                d="m 30,50 h 40"
                            />
                            <path
                                className={`${styles.line} ${styles.bottom}`}
                                d="m 30,67 h 40 c 12.796276,0 15.357889,-11.717785 15.357889,-26.851538 0,-15.133752 -4.786586,-27.274118 -16.667516,-27.274118 -11.88093,0 -18.499247,6.994427 -18.435284,17.125656 l 0.252538,40"
                            />
                        </svg>
                    </button>
                    <div id="primary-navigation" className={styles.menu}>
                        <ul>
                            {['Accueil', 'Portfolio', 'Profil', 'Contact'].map(
                                (text, index) => {
                                    const href =
                                        text === 'Accueil'
                                            ? '/'
                                            : `/${text.toLowerCase()}`;
                                    return (
                                        <li
                                            key={index}
                                            className={styles.link}
                                            ref={(el) => {
                                                if (el)
                                                    linksRef.current[index] =
                                                        el;
                                            }}
                                        >
                                            <Link
                                                href={href}
                                                className={
                                                    pathname === href
                                                        ? styles.active
                                                        : ''
                                                }
                                                aria-current={
                                                    pathname === href
                                                        ? 'page'
                                                        : undefined
                                                }
                                                onClick={closeMenu}
                                            >
                                                <span className="text1">
                                                    {text}
                                                </span>
                                                <span
                                                    className="text2"
                                                    aria-hidden="true"
                                                >
                                                    {text}
                                                </span>
                                            </Link>
                                        </li>
                                    );
                                }
                            )}
                        </ul>
                        <div className={styles.socials}>
                            <a
                                href="https://github.com/Otoktone/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src="/icons/github.svg"
                                    width={20}
                                    height={20}
                                    alt="GitHub logo Otoktone Alexandre Desmot développeur web vannes"
                                    loading="lazy"
                                />
                            </a>
                            <a
                                href="https://fr.linkedin.com/in/alexandre-desmot-145a34182"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src="/icons/linkedin.svg"
                                    width={20}
                                    height={20}
                                    alt="LinkedIn logo Alexandre Desmot Otoktone développeur web vannes"
                                    loading="lazy"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
