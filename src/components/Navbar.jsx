import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import logoLight from '../assets/image.png';
import logoDark from '../assets/1776189302540(1).png';

const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showReserveButton, setShowReserveButton] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollTimeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Mostrar el botón si hemos bajado más de 400px
      if (currentScrollY > 400) {
        setShowReserveButton(true);
      } else {
        setShowReserveButton(false);
      }

      // Ocultar navbar al hacer scroll hacia abajo, mostrar al hacer scroll hacia arriba
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsNavbarVisible(false);
        setIsOpen(false); // También cerramos el menú móvil si está abierto
      } else {
        setIsNavbarVisible(true);
      }

      lastScrollY = currentScrollY;

      // Limpiar el timeout anterior si seguimos haciendo scroll
      clearTimeout(scrollTimeout);
      
      // Si el usuario deja de hacer scroll durante 800ms, mostramos el header
      scrollTimeout = setTimeout(() => {
        setIsNavbarVisible(true);
      }, 800);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`${styles.navbar} ${isOpen ? styles.open : ''} ${!isNavbarVisible ? styles.navbarHidden : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <a href="#">
            <img src={isDarkMode ? logoDark : logoLight} alt="Renomotriz Logo" className={styles.logoImage} />
          </a>
        </div>
        
        <div className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          <a href="#home" onClick={() => setIsOpen(false)}>Inicio</a>
          <a href="#services" onClick={() => setIsOpen(false)}>Servicios</a>
          <a href="#testimonials" onClick={() => setIsOpen(false)}>Testimonios</a>
          <button 
            data-cal-namespace=""
            data-cal-link="rick/15min" 
            data-cal-config='{"layout":"month_view"}'
            className={`btn btn-primary ${styles.headerReserveBtn} ${showReserveButton ? styles.btnVisible : styles.btnHidden}`}
            onClick={() => setIsOpen(false)}
            tabIndex={showReserveButton ? 0 : -1}
            aria-hidden={!showReserveButton}
          >
            Reserva Ahora
          </button>
        </div>

        <div className={styles.hamburger} onClick={toggleMenu}>
          <div className={styles.bar}></div>
          <div className={styles.bar}></div>
          <div className={styles.bar}></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
