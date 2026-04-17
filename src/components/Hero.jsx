import { useEffect } from 'react';
import { getCalApi } from '@calcom/embed-react';
import styles from './Hero.module.css';

const Hero = () => {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("ui", { 
        "styles": { "branding": { "brandColor": "#000000" } }, 
        "hideEventTypeDetails": false, 
        "layout": "month_view" 
      });
    })();
  }, []);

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
          <button 
            data-cal-namespace=""
            data-cal-link="rick/15min" 
            data-cal-config='{"layout":"month_view"}'
            className="btn btn-primary pulse-hover"
          >
            Reserva Ahora
          </button>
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
