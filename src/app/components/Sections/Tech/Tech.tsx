import Image from 'next/image';
import styles from './Tech.module.scss';

type Technology = {
    name: string;
    image: string;
    url: string;
};

const Tech = () => {
    const technologies: Technology[] = [
        {
            name: 'Alpine Linux',
            image: '/tech/logo_alpine_linux.svg',
            url: 'https://alpinelinux.org',
        },
        {
            name: 'CSS3',
            image: '/tech/logo_css3.svg',
            url: 'https://www.w3.org/TR/css/',
        },
        {
            name: 'Debian Linux',
            image: '/tech/logo_debian_linux.svg',
            url: 'https://www.debian.org',
        },
        {
            name: 'Docker',
            image: '/tech/logo_docker_blue.svg',
            url: 'https://www.docker.com',
        },
        {
            name: 'HTML5',
            image: '/tech/logo_html5.svg',
            url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
        },
        {
            name: 'JavaScript',
            image: '/tech/logo_javascript.webp',
            url: 'https://www.javascript.com',
        },
        {
            name: 'Kubernetes',
            image: '/tech/logo_kubernetes.webp',
            url: 'https://kubernetes.io',
        },
        {
            name: 'MySQL',
            image: '/tech/logo_mysql.webp',
            url: 'https://www.mysql.com',
        },
        {
            name: 'PHP',
            image: '/tech/logo_php.svg',
            url: 'https://www.php.net',
        },
        {
            name: 'Plesk',
            image: '/tech/logo_plesk.webp',
            url: 'https://www.plesk.com',
        },
        {
            name: 'Proxmox',
            image: '/tech/logo_proxmox.svg',
            url: 'https://www.proxmox.com',
        },
        {
            name: 'React',
            image: '/tech/logo_react.svg',
            url: 'https://reactjs.org',
        },
        {
            name: 'TypeScript',
            image: '/tech/logo_typescript.svg',
            url: 'https://www.typescriptlang.org',
        },
        {
            name: 'WordPress',
            image: '/tech/logo_wordpress.webp',
            url: 'https://wordpress.org',
        },
        {
            name: 'Gsap',
            image: '/tech/logo_gsap.svg',
            url: 'https://gsap.com/',
        },
        {
            name: 'phpMyAdmin',
            image: '/tech/logo_phpmyadmin.svg',
            url: 'https://www.phpmyadmin.net',
        },
        {
            name: 'Symfony',
            image: '/tech/logo_symfony.svg',
            url: 'https://symfony.com',
        },
        {
            name: 'Sass',
            image: '/tech/logo_sass.svg',
            url: 'https://sass-lang.com',
        },
        {
            name: 'Scaleway',
            image: '/tech/logo_scaleway.webp',
            url: 'https://www.scaleway.com/',
        },
        {
            name: 'Nginx',
            image: '/tech/logo_nginx.svg',
            url: 'https://nginx.org/',
        },
        {
            name: 'Apache',
            image: '/tech/logo_apache.svg',
            url: 'https://httpd.apache.org/',
        },
    ];

    const shuffleArray = (array: Technology[]) => {
        return array.sort(() => Math.random() - 0.5);
    };

    return (
        <section id={styles.tech}>
            <div className={styles.techContainer}>
                <div className={styles.techLayout}></div>
                {[...Array(4)].map((_, i) => {
                    const isDecorativeColumn = i !== 0;

                    return (
                        <div
                            key={i}
                            className={
                                i % 2 === 0
                                    ? styles.leftColumn
                                    : styles.rightColumn
                            }
                            aria-hidden={isDecorativeColumn || undefined}
                        >
                            {technologies
                                .concat(shuffleArray(technologies))
                                .map((tech, index) => {
                                    const isDecorativeCopy =
                                        isDecorativeColumn ||
                                        index >= technologies.length;

                                    return (
                                        <div
                                            key={index}
                                            className={styles.techCard}
                                            aria-hidden={
                                                isDecorativeCopy || undefined
                                            }
                                        >
                                            <a
                                                href={tech.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                tabIndex={
                                                    isDecorativeCopy
                                                        ? -1
                                                        : undefined
                                                }
                                            >
                                                <Image
                                                    src={tech.image}
                                                    alt=""
                                                    width={0}
                                                    height={0}
                                                    loading="lazy"
                                                />
                                                <span>{tech.name}</span>
                                            </a>
                                        </div>
                                    );
                                })}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Tech;
