import styles from './Services.module.css';

const services = [
  { icon: '/assets/freight.svg', name: 'Road freight', lines: ['Move goods between cities with planned routes.', 'Coordinate shipments with a single point of contact.'] },
  { icon: '/assets/warehouse.svg', name: 'Warehousing', lines: ['Keep inventory organized and ready for dispatch.', 'Plan storage and handling around your needs.'] },
  { icon: '/assets/last-mile.svg', name: 'Last-mile delivery', lines: ['Connect distribution hubs with final destinations.', 'Plan delivery windows for your customers.'] },
];

export default function Services() {
  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className={styles.heading}>Our services</h2>
        <ul className={styles.grid}>
          {services.map(({ icon, name, lines }) => (
            <li key={name} className={styles.card}>
              <article>
                <div className={styles.cardHead}>
                  <img className={styles.icon} src={icon} width="64" height="64" alt="" loading="lazy" decoding="async" />
                  <h3 className={styles.name}>{name}</h3>
                </div>
                <p className={styles.primary}>{lines[0]}</p>
                <p className={styles.secondary}>{lines[1]}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
