import React from 'react';
import { MapPin, Phone, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact: React.FC = () => {
  const contactInfo = {
    phone: "+39 123 456 7890",
    instagram: "@donadabarbershop",
    address: "Via Roma 123, Milano, Italia",
    hours: [
      { day: "Lunedì - Venerdì", time: "09:00 - 19:00" },
      { day: "Sabato", time: "09:00 - 18:00" },
      { day: "Domenica", time: "Chiuso" }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 360,
      transition: {
        duration: 0.6,
        ease: "easeInOut" as const
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.2
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Contattaci
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Prenota il tuo appuntamento o chiedi informazioni
        </motion.p>
        
        <motion.div 
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="contact-info" variants={cardVariants}>
            <motion.div 
              className="info-card"
              whileHover={{
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="info-icon"
                variants={iconVariants}
                whileHover="hover"
              >
                <Phone size={30} />
              </motion.div>
              <h3>Telefono</h3>
              <p>{contactInfo.phone}</p>
              <motion.a 
                href={`tel:${contactInfo.phone}`} 
                className="btn btn-primary"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Chiama Ora
              </motion.a>
            </motion.div>

            <motion.div 
              className="info-card"
              whileHover={{
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="info-icon"
                variants={iconVariants}
                whileHover="hover"
              >
                <Instagram size={30} />
              </motion.div>
              <h3>Instagram</h3>
              <p>{contactInfo.instagram}</p>
              <motion.a 
                href={`https://instagram.com/${contactInfo.instagram.replace('@', '')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Seguici
              </motion.a>
            </motion.div>

            <motion.div 
              className="info-card"
              whileHover={{
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="info-icon"
                variants={iconVariants}
                whileHover="hover"
              >
                <MapPin size={30} />
              </motion.div>
              <h3>Indirizzo</h3>
              <p>{contactInfo.address}</p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hours-section"
            variants={cardVariants}
            whileHover={{
              y: -5,
              transition: { duration: 0.3 }
            }}
          >
            <h3>Orari di Apertura</h3>
            <div className="hours-list">
              {contactInfo.hours.map((hour, index) => (
                <motion.div 
                  key={index} 
                  className="hour-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="day">{hour.day}</span>
                  <span className="time">{hour.time}</span>
                </motion.div>
              ))}
            </div>
            <motion.div 
              className="cta-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              <p>Hai bisogno di un appuntamento?</p>
              <motion.a 
                href={`tel:${contactInfo.phone}`} 
                className="btn btn-primary"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <Phone size={20} />
                Prenota Ora
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
