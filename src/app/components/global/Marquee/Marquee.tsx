import styles from './Marquee.module.scss';

const MARQUEE_TEXT =
    "OTOKTONE · ALEXANDRE DESMOT · CONCEPTION ET DÉVELOPPEMENT D'APPLICATIONS WEB · VANNES · BRETAGNE ·";
const MARQUEE_COPIES = Array.from({ length: 4 });

const Marquee = () => {
    return (
        <div className={styles.marquee}>
            <div className={styles.marqueeTrack}>
                <div className={styles.marqueeGroup}>
                    {MARQUEE_COPIES.map((_, index) => (
                        <span key={index} aria-hidden={index > 0}>
                            {MARQUEE_TEXT}
                        </span>
                    ))}
                </div>
                <div className={styles.marqueeGroup} aria-hidden="true">
                    {MARQUEE_COPIES.map((_, index) => (
                        <span key={index}>{MARQUEE_TEXT}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Marquee;
