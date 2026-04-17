import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 1,
    name: 'Carlos Ruiz',
    role: 'Cliente Frecuente',
    content: 'El nivel de profesionalismo es increíble. Mi auto quedó como nuevo después de visitar el taller. Completamente recomendados.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Mariana López',
    role: 'Propietaria de Flota',
    content: 'Manejan el mantenimiento de nuestros vehículos empresariales. Su sistema de diagnóstico es rápido y acertado.',
    rating: 5,
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className={`section ${styles.testimonials}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Lo que dicen nuestros <span className="text-accent">Clientes</span></h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((testi) => (
            <div key={testi.id} className={styles.card}>
              <div className={styles.stars}>
                {'★'.repeat(testi.rating)}
              </div>
              <p className={styles.content}>"{testi.content}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>
                  {testi.name.charAt(0)}
                </div>
                <div>
                  <h4 className={styles.name}>{testi.name}</h4>
                  <p className={styles.role}>{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
