import styles from './Footer.module.css';
import logoLight from '../assets/image.png';
import logoDark from '../assets/1776189302540(1).png';

const Footer = ({ isDarkMode }) => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <div className={styles.logo}>
            <img src={isDarkMode ? logoDark : logoLight} alt="Renomotriz Logo" className={styles.logoImage} />
          </div>
          <p className={styles.desc}>
            Elevando el estándar del cuidado automotriz con tecnología avanzada y servicio excepcional.
          </p>
        </div>

        <div className={styles.links}>
          <h4 className={styles.title}>Vínculos</h4>
          <ul>
            <li><a href="#home">Inicio</a></li>
            <li><a href="#services">Servicios</a></li>
            <li><a href="#testimonials">Testimonios</a></li>
          </ul>
        </div>

        <div className={styles.contact}>
          <h4 className={styles.title}>Contacto</h4>
          <p>📞 3024403162</p>
          <p>✉️ contacto@aut</p>
          <p>📍 Carrera 44a #31-155</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Auto Servicio Web. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
