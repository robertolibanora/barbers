import React from 'react';
import { Scissors, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero: React.FC = () => {
  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Stile <span className="highlight">Professionale</span><br />
              Per Uomini <span className="highlight">Moderni</span>
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Scopri l'arte del taglio e della barba con i nostri esperti. 
              Qualità, precisione e stile in ogni dettaglio.
            </motion.p>
            <div className="hero-buttons">
              <motion.a 
                href="#services" 
                className="btn btn-primary"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <Scissors size={20} />
                I Nostri Servizi
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn btn-outline"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <Phone size={20} />
                Prenota Ora
              </motion.a>
            </div>
          </div>
          <div className="hero-visual">
            <motion.div 
              className="hero-image-placeholder"
              animate={{ 
                y: [-5, 5, -5]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <Scissors size={80} color="#d4af37" />
              <p>DonadaBarber</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
