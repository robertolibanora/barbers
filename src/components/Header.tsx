import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1]);
  const headerBlur = useTransform(scrollY, [0, 100], [10, 20]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };



  return (
    <motion.header 
      className={`header ${scrolled ? 'scrolled' : ''}`}
      style={{
        opacity: headerOpacity,
        backdropFilter: `blur(${headerBlur}px)`
      }}
    >
      <div className="container">
        <div className="header-content">
          <motion.div 
            className="logo"
            initial="hidden"
            animate="visible"
            variants={navVariants}
          >
            <motion.h1
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              Donada<span>Barber</span>
            </motion.h1>
          </motion.div>
          
          <motion.nav 
            className={`nav ${isMenuOpen ? 'nav-open' : ''}`}
            initial="visible"
            animate="visible"
          >
            <motion.a 
              href="#home" 
              onClick={() => setIsMenuOpen(false)}
              whileHover={{
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              Home
            </motion.a>
            <motion.a 
              href="#services" 
              onClick={() => setIsMenuOpen(false)}
              whileHover={{
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              Servizi
            </motion.a>
            <motion.a 
              href="#team" 
              onClick={() => setIsMenuOpen(false)}
              whileHover={{
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              Team
            </motion.a>
            <motion.a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)}
              whileHover={{
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              Contatti
            </motion.a>
          </motion.nav>

          <motion.button 
            className="mobile-menu-btn" 
            onClick={toggleMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
