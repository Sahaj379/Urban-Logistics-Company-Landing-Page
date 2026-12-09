import Button from './Button.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.title}>Let’s plan your next shipment.</h2>
          <p className={styles.text}>Explore the service that fits your business.</p>
        </div>
        <div className={styles.cta}>
          <Button href="#services">Explore services</Button>
        </div>
        <div className={styles.info}>
          <p className={styles.brand}>Urban Logistics Company India</p>
          <p className={styles.services}>Road freight • Warehousing • Last-mile</p>
        </div>
      </div>
    </footer>
  );
}
