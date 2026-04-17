import { forwardRef } from 'react';
import styles from './Footer.module.css';
import logoLight from '../assets/image.png';
import logoDark from '../assets/1776189302540(1).png';

const Footer = forwardRef(({ isDarkMode }, ref) => {
  return (
    <footer id="contact" className={styles.footer} ref={ref}>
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
          <p>
            <a href="https://wa.me/573024403162" target="_blank" rel="noopener noreferrer">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 414.7c-32 0-63.5-8.5-91.2-24.8l-6.5-3.8-67.9 17.8 18.1-66.2-4.2-6.7c-17.9-28.5-27.3-61.6-27.3-95.9 0-104.2 84.8-189 189-189 50.4 0 97.9 19.7 133.6 55.4s55.4 83.2 55.4 133.6c0 104.2-84.8 189-189 189zm103.6-141.5c-5.7-2.8-33.8-16.7-39-18.6-5.2-1.9-9-2.8-12.8 2.8-3.8 5.7-14.7 18.6-18 22.3-3.3 3.8-6.6 4.3-12.3 1.4-5.7-2.8-24.1-8.9-45.9-28.4-17-15.2-28.5-34-31.8-39.7-3.3-5.7-.3-8.8 2.6-11.6 2.6-2.6 5.7-6.6 8.5-10 2.8-3.3 3.8-5.7 5.7-9.5 1.9-3.8.9-7.1-.5-10-1.4-2.8-12.8-30.8-17.5-42.2-4.6-11.1-9.3-9.6-12.8-9.8-3.3-.2-7.1-.2-10.9-.2-3.8 0-10 1.4-15.6 7.1-5.7 5.7-21.8 21.3-21.8 52s22.3 60.5 25.4 64.6c3.1 4.3 44 67.2 106.6 94.3 14.9 6.4 26.5 10.3 35.6 13.1 15 4.8 28.7 4.1 39.5 2.5 12.1-1.8 33.8-13.8 38.6-27.1 4.7-13.3 4.7-24.6 3.3-27.1-1.4-2.5-5.2-4-10.9-6.8z"></path>
              </svg> 3024403162
            </a>
          </p>
          <p>
            <a href="mailto:siniestros@renomotriz.com?subject=Consulta%20desde%20sitio%20web">
              ✉️ siniestros@renomotriz.com
            </a>
          </p>
          <p>
            <a href="https://www.google.com/maps/search/?api=1&query=Carrera+44a+%2331-155" target="_blank" rel="noopener noreferrer">
              📍 Carrera 44a #31-155
            </a>
          </p>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Auto Servicio Web. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
