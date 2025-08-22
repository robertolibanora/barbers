import React from 'react';
import { Instagram, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import './Team.css';

const Team: React.FC = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Marco Donada",
      role: "Barber Senior",
      description: "Specializzato in tagli classici e moderni, con oltre 8 anni di esperienza nel settore.",
      phone: "+39 123 456 7890",
      instagram: "@marcodonada_barber"
    },
    {
      id: 2,
      name: "Alessio Rossi",
      role: "Barber Stylist",
      description: "Esperto in styling creativo e modellatura barba, appassionato di tendenze moderne.",
      phone: "+39 098 765 4321",
      instagram: "@alessiorossi_stylist"
    }
  ];

  const cardVariants = {
    hover: {
      y: -5,
      transition: { duration: 0.3 }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <section id="team" className="section team">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Il Nostro Team
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Professionisti esperti e appassionati del loro mestiere
        </motion.p>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.div 
              key={member.id} 
              className="team-card"
              variants={cardVariants}
              whileHover="hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="team-avatar">
                <motion.div 
                  className="avatar-placeholder"
                  animate={{ 
                    y: [-3, 3, -3]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {member.name.split(' ')[0][0]}{member.name.split(' ')[1][0]}
                </motion.div>
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-description">{member.description}</p>
                <div className="team-contacts">
                  <motion.a 
                    href={`tel:${member.phone}`} 
                    className="contact-btn phone"
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Phone size={18} />
                    {member.phone}
                  </motion.a>
                  <motion.a 
                    href={`https://instagram.com/${member.instagram.replace('@', '')}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="contact-btn instagram"
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Instagram size={18} />
                    {member.instagram}
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
