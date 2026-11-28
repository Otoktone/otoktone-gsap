import Link from 'next/link';

import Email from '@/app/components/global/Email';
import styles from './ContentMentions.module.scss';

const ContentMentions = () => {
    const phone: string = '+33635443347';

    return (
        <section id={styles.contentMentions}>
            <div className={styles.mentionsContainer}>
                {/* eslint-disable react/no-unescaped-entities */}
                <h2>1. Éditeur du site</h2>
                <p>
                    Le site <Link href={'/'}>Otoktone.fr</Link> est édité par :
                    <br />
                    <br />
                    Alexandre DESMOT
                    <br />
                    Email : <Email />
                    <br />
                    Téléphone : <a href={`tel:${phone}`}>{phone}</a>
                </p>
                <h2>2. Hébergement</h2>
                <p>
                    Le site <Link href={'/'}>Otoktone.fr</Link> est hébergé par
                    :
                    <br />
                    <br />
                    <a
                        href="https://www.scaleway.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        SCALEWAY
                    </a>
                    <br />
                    Siège social : 8 rue de la Ville l'Evêque, 75008 PARIS
                    <br />
                    Site web :{' '}
                    <a
                        href="https://www.scaleway.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        https://www.scaleway.com
                    </a>
                </p>
                <h2>3. Propriété intellectuelle</h2>
                <p>
                    L'ensemble des contenus présents sur le site{' '}
                    <Link href={'/'}>Otoktone.fr</Link> (textes, images, logos,
                    vidéos, etc.) est protégé par le droit d'auteur et
                    appartient à Alexandre Desmot, sauf mention contraire.
                    <br />
                    Les images utilisées sur le site provenant de{' '}
                    <a
                        href="https://www.freepik.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Freepik
                    </a>{' '}
                    sont sous licence et respectent les conditions d'utilisation
                    du fournisseur. Toute reproduction, distribution ou
                    modification des contenus sans autorisation préalable est
                    interdite.
                </p>
                <h2>4. Données personnelles et cookies</h2>
                <p>
                    Le site <Link href={'/'}>Otoktone.fr</Link> utilise Google
                    Tag Manager pour collecter des statistiques anonymes sur
                    l'utilisation du site.
                </p>
                <ul>
                    <li>
                        Cookies essentiels : Nécessaires au bon fonctionnement
                        du site.
                    </li>
                    <li>
                        Cookies analytiques : Permettent d'améliorer
                        l'expérience utilisateur (désactivés par défaut,
                        activables par consentement).
                    </li>
                </ul>
                <h2>5. Responsabilité</h2>
                <p>
                    L'éditeur du site s'efforce de fournir des informations à
                    jour et exactes, mais ne saurait être tenu responsable :
                    <br />
                </p>
                <ul>
                    <li>
                        Des erreurs, omissions ou d'une éventuelle
                        indisponibilité du site.
                    </li>
                    <li>
                        De l'utilisation qui pourrait être faite des
                        informations publiées.
                    </li>
                    <li>
                        De tout dommage direct ou indirect résultant de l'accès
                        au site.
                    </li>
                </ul>
                <h2>6. Liens hypertextes</h2>
                <p>
                    Le site <Link href={'/'}>Otoktone.fr</Link> peut contenir
                    des liens vers des sites tiers. L'éditeur du site n'a aucun
                    contrôle sur ces derniers et ne saurait être tenu
                    responsable de leur contenu.
                </p>
                <h2>7. Contact</h2>
                <p>
                    Une page dédiée est disponible pour toute demande de{' '}
                    <a href="/contact">contact</a>.
                </p>
                {/* eslint-enable react/no-unescaped-entities */}
            </div>
        </section>
    );
};

export default ContentMentions;
