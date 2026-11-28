'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import Image from 'next/image';
import CTA from '@/app/components/global/CTA/CTA';
import styles from './Informations.module.scss';

const Informations = () => {
    const [recipientEmail, setRecipientEmail] = useState('');

    useEffect(() => {
        const user = 'alexandre.desmot';
        const domain = 'otoktone.fr';
        setRecipientEmail(`${user}@${domain}`);
    }, []);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!recipientEmail) return;

        const formData = new FormData(event.currentTarget);
        const name = String(formData.get('name') ?? '').trim();
        const senderEmail = String(formData.get('email') ?? '').trim();
        const subject = String(formData.get('subject') ?? '').trim();
        const message = String(formData.get('message') ?? '').trim();

        const body = [
            `Nom : ${name}`,
            `E-mail : ${senderEmail}`,
            `Sujet : ${subject}`,
            '',
            message,
            '',
            "Message préparé depuis le formulaire de contact d'Otoktone.fr",
        ].join('\n');

        window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(
            `[Contact Otoktone] ${subject}`
        )}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section id={styles.informations}>
            <div className={styles.informationsContainer}>
                <header className={styles.contactHeader}>
                    <h2>Comment me contacter ?</h2>
                    <p>
                        Vous pouvez me contacter par email, téléphone ou via les
                        réseaux sociaux.
                    </p>
                </header>

                <div className={styles.contactLayout}>
                    <aside
                        className={styles.contactMethods}
                        aria-labelledby="contact-methods-title"
                    >
                        <h3 id="contact-methods-title">Contact</h3>
                        <ul>
                            <li>
                                <Image
                                    src="/icons/mail.svg"
                                    width={20}
                                    height={20}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <div>
                                    <span className={styles.methodLabel}>
                                        E-mail
                                    </span>
                                    {recipientEmail ? (
                                        <a
                                            href={`mailto:${recipientEmail}`}
                                            className={styles.methodLink}
                                        >
                                            {recipientEmail}
                                        </a>
                                    ) : (
                                        <span className={styles.methodValue}>
                                            Adresse en cours de chargement
                                        </span>
                                    )}
                                </div>
                            </li>
                            <li>
                                <Image
                                    src="/icons/phone.svg"
                                    width={20}
                                    height={20}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <div>
                                    <span className={styles.methodLabel}>
                                        Téléphone
                                    </span>
                                    <a
                                        href="tel:+33635443347"
                                        className={styles.methodLink}
                                    >
                                        +33 6 35 44 33 47
                                    </a>
                                </div>
                            </li>
                        </ul>

                        <h3 className={styles.socialTitle}>Réseaux sociaux</h3>
                        <ul>
                            <li>
                                <Image
                                    src="/icons/facebook.svg"
                                    width={20}
                                    height={20}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <a
                                    href="https://www.facebook.com/alexotoktone/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`blank ${styles.methodLink} ${styles.externalLink}`}
                                >
                                    Facebook
                                </a>
                            </li>
                            <li>
                                <Image
                                    src="/icons/instagram.svg"
                                    width={20}
                                    height={20}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <a
                                    href="https://www.instagram.com/otoktone.fr/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`blank ${styles.methodLink} ${styles.externalLink}`}
                                >
                                    Instagram
                                </a>
                            </li>
                            <li>
                                <Image
                                    src="/icons/twitter-x.svg"
                                    width={20}
                                    height={20}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <a
                                    href="https://x.com/otoktonefr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`blank ${styles.methodLink} ${styles.externalLink}`}
                                >
                                    X - Twitter
                                </a>
                            </li>
                        </ul>
                    </aside>

                    <div className={styles.formCard}>
                        <div className={styles.formHeader}>
                            <span>root@otoktone:~$</span>
                            <span>Message</span>
                        </div>
                        <p id="contact-form-note" className={styles.formNotice}>
                            Le bouton prépare un e-mail et ouvre votre logiciel
                            de messagerie. L’envoi se finalise depuis ce
                            logiciel. Si aucun logiciel ne s’ouvre, vous pouvez
                            me joindre par téléphone ou via les réseaux sociaux.
                        </p>

                        <form
                            className={styles.contactForm}
                            method="post"
                            onSubmit={handleSubmit}
                            aria-describedby="contact-form-note"
                        >
                            <div className={styles.formGrid}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="contact-name">Nom</label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        maxLength={100}
                                        required
                                        placeholder="Votre nom"
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="contact-email">
                                        Adresse e-mail
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        maxLength={254}
                                        required
                                        placeholder="vous@exemple.fr"
                                    />
                                </div>

                                <div
                                    className={`${styles.formGroup} ${styles.formGroupFull}`}
                                >
                                    <label htmlFor="contact-subject">
                                        Sujet
                                    </label>
                                    <input
                                        id="contact-subject"
                                        name="subject"
                                        type="text"
                                        maxLength={150}
                                        required
                                        placeholder="Sujet de votre demande"
                                    />
                                </div>

                                <div
                                    className={`${styles.formGroup} ${styles.formGroupFull}`}
                                >
                                    <label htmlFor="contact-message">
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={6}
                                        maxLength={3000}
                                        required
                                        placeholder="Votre message"
                                    />
                                </div>
                            </div>

                            <CTA
                                className={styles.submitCTA}
                                variant="contact"
                                type="submit"
                                disabled={!recipientEmail}
                            >
                                Envoyer le message
                            </CTA>
                        </form>

                        <noscript>
                            <p className={styles.noScriptNotice}>
                                Le formulaire nécessite JavaScript. Les liens
                                téléphone et réseaux sociaux ci-dessus restent
                                disponibles.
                            </p>
                        </noscript>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Informations;
