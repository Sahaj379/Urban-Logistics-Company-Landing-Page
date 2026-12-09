import Button from './Button.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.panel}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>LOGISTICS MADE SIMPLE</p>
          <h1 id="hero-title" className={styles.title}>
            <span>Move smarter.</span> <span>Deliver better.</span>
          </h1>
          <p className={styles.lead}>
            <span>Reliable logistics for growing businesses.</span>{' '}
            <span>From storage to final delivery.</span>
          </p>
          <Button href="#services">Explore services</Button>
        </div>
        <div className={styles.art}>
          <img
            src="/assets/hero.svg"
            width="680"
            height="440"
            alt="delivery truck against city skyline"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
