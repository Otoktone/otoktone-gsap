import Link from 'next/link';
import styles from './ContentAccessibilite.module.scss';

const ContentAccessibilite = () => {
    return (
        <section id={styles.contentAccessibilite}>
            <div className={styles.accessibiliteContainer}>
                <h2>1. Engagement en faveur de l&apos;accessibilité</h2>
                <p>
                    Otoktone s&apos;efforce de rendre ses contenus et ses
                    fonctionnalités accessibles au plus grand nombre. Cette
                    démarche s&apos;inscrit dans une volonté d&apos;amélioration continue.
                </p>

                <h2>2. État de conformité</h2>
                <p>
                    Le site n&apos;a pas fait l&apos;objet d&apos;un audit complet au regard du
                    Référentiel général d&apos;amélioration de l&apos;accessibilité
                    (RGAA). Son niveau de conformité au RGAA n&apos;est donc pas
                    évalué. Aucune conformité au RGAA ou aux WCAG n&apos;est
                    annoncée.
                </p>

                <h2>3. Méthode et outils d&apos;évaluation</h2>
                <p>
                    WAVE a été utilisé pour une première vérification. Cet outil
                    aide à repérer certains problèmes potentiels, mais cette
                    vérification ne constitue pas un audit complet de
                    conformité au RGAA. Elle ne permet pas, à elle seule,
                    d&apos;établir un niveau de conformité.
                </p>

                <h2>
                    4. Contenus et fonctionnalités non accessibles
                </h2>
                <p>
                    Aucun inventaire exhaustif des éventuelles difficultés
                    d&apos;accessibilité n&apos;a été établi à ce jour. Les résultats
                    d&apos;une vérification automatisée isolée ne suffisent pas à
                    confirmer ou à écarter des difficultés pour l&apos;ensemble des
                    contenus et des usages du site.
                </p>

                <h2>5. Amélioration et contact</h2>
                <p>
                    Si vous rencontrez une difficulté pour consulter un contenu
                    ou utiliser une fonctionnalité, vous pouvez la signaler
                    depuis la page <Link href="/contact/">Contact</Link>. Votre
                    retour pourra aider à identifier les améliorations à
                    apporter.
                </p>

                <h2>6. Date de la déclaration</h2>
                <p>Déclaration publiée le 28 novembre 2026.</p>
            </div>
        </section>
    );
};

export default ContentAccessibilite;
