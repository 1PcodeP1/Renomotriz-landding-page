import styles from './Services.module.css';

const services = [
  {
    id: 1,
    icon: '🔧',
    title: 'Mantenimiento Preventivo',
    description: 'Evita fallas costosas con nuestro programa de revisión general y cambios de aceite de alta tecnología.',
  },
  {
    id: 2,
    icon: '💻',
    title: 'Diagnóstico Computarizado',
    description: 'Escáneres de última generación para identificar problemas electrónicos con precisión milimétrica.',
  },
  {
    id: 3,
    icon: '⚙️',
    title: 'Reparación de Motores',
    description: 'Restauración y ajuste de motores con repuestos originales para garantizar potencia y durabilidad.',
  }
];

const Services = () => {
  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Nuestros <span className="text-accent">Servicios</span></h2>
          <p className={styles.subtitle}>Soluciones integrales de alto rendimiento para el cuidado de tu vehículo.</p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.id} className={`glass-panel ${styles.card}`}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{service.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              <a href="#contact" className={styles.cardLink}>Saber Más &rarr;</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
