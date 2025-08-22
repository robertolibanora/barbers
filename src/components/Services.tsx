import React from 'react';
import { Scissors, User, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './Services.css';

const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <Scissors size={40} />,
      title: "Taglio Classico",
      description: "Taglio tradizionale con forbici e pettine, perfetto per ogni occasione.",
      features: ["Consulenza personalizzata", "Lavaggio e styling", "Finitura professionale"]
    },
    {
      id: 2,
      icon: <User size={40} />,
      title: "Barba & Styling",
      description: "Modellatura e cura della barba con prodotti di qualità professionale.",
      features: ["Modellatura personalizzata", "Trattamento idratante", "Olio per barba"]
    },
    {
      id: 3,
      icon: <Star size={40} />,
      title: "Combo Taglio + Barba",
      description: "Il pacchetto completo per un look impeccabile e professionale.",
      features: ["Taglio personalizzato", "Barba modellata", "Trattamento completo"]
    }
  ];

  const cardVariants = {
    hover: {
      y: -8,
      transition: { duration: 0.3 }
    }
  };

  const iconVariants = {
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section id="services" className="section services">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          I Nostri Servizi
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Qualità professionale e attenzione ai dettagli in ogni servizio
        </motion.p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={service.id} 
              className="service-card"
              variants={cardVariants}
              whileHover="hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="service-icon"
                variants={iconVariants}
                whileHover="hover"
              >
                {service.icon}
              </motion.div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
