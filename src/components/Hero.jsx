import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent} animate-fade-in`}>
        <span className={styles.badge}>Servicio de lujo 🚗</span>
        <h1 className={styles.title}>
          Revolucionando el <br />
          <span className="text-gradient">Servicio Automotriz</span>
        </h1>
        <p className={styles.subtitle}>
          Experiencia, precisión y tecnología al alcance de tu mano.
          Expertos apasionados por mantener tu vehículo en estado impecable.
        </p>
        <div className={styles.ctaGroup}>
          <a href="#contact" className="btn btn-primary pulse-hover">Reserva Ahora</a>
          <a href="#services" className="btn btn-outline">Descubrir Más</a>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <h3>10K+</h3>
            <p>Clientes Felices</p>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.statItem}>
            <h3>25+</h3>
            <p>Años de Experiencia</p>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.statItem}>
            <h3>100%</h3>
            <p>Garantía de Satisfacción</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
