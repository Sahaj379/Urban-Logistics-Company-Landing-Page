import styles from './Header.module.css';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.logo} href="#home">
          <img src="/assets/logo.svg" width="260" height="48" alt="Urban Logistics Company India" />
        </a>
        <nav className={styles.nav} aria-label="Primary">
          <ul>
            {links.map(({ href, label }) => (
              <li key={href}><a className={styles.link} href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
