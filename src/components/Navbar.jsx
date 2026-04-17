import { useState } from 'react';
import styles from './Navbar.module.css';
import logoLight from '../assets/image.png';
import logoDark from '../assets/1776189302540(1).png';

const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`${styles.navbar} ${isOpen ? styles.open : ''}`}>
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
          <a href="#contact" className="btn btn-primary pulse-hover" onClick={() => setIsOpen(false)}>Agenda Ahora</a>
          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle theme">
            {isDarkMode ? '☀️' : '🌙'}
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
