import React from 'react';
import { Instagram, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const linkVariants = {
    hover: {
      y: -3,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <motion.div 
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="footer-brand" variants={itemVariants}>
            <motion.h3
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
            >
              Donada<span>Barber</span>
            </motion.h3>
            <p>Stile professionale per uomini moderni</p>
          </motion.div>
          
          <motion.div className="footer-links" variants={itemVariants}>
            <motion.div className="footer-section" variants={itemVariants}>
              <h4>Servizi</h4>
              <ul>
                <motion.li
                  whileHover="hover"
                  variants={linkVariants}
                >
                  <a href="#services">Taglio Classico</a>
                </motion.li>
                <motion.li
                  whileHover="hover"
                  variants={linkVariants}
                >
                  <a href="#services">Barba & Styling</a>
                </motion.li>
                <motion.li
                  whileHover="hover"
                  variants={linkVariants}
                >
                  <a href="#services">Combo Completo</a>
                </motion.li>
              </ul>
            </motion.div>
            
            <motion.div className="footer-section" variants={itemVariants}>
              <h4>Contatti</h4>
              <ul>
                <motion.li
                  whileHover="hover"
                  variants={linkVariants}
                >
                  <a href="tel:+391234567890">
                    <Phone size={16} />
                    +39 123 456 7890
                  </a>
                </motion.li>
                <motion.li
                  whileHover="hover"
                  variants={linkVariants}
                >
                  <a href="https://instagram.com/donadabarbershop" target="_blank" rel="noopener noreferrer">
                    <Instagram size={16} />
                    @donadabarbershop
                  </a>
                </motion.li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p>&copy; 2024 DonadaBarbershop. Tutti i diritti riservati.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
