"use client";

import styles from './Team.module.css';
import { motion } from 'framer-motion';

const team = [
  {
    name: "Alexei V.",
    role: "Lead IFMGA Guide",
    stats: "7x K2 Summits",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Tsering S.",
    role: "Head of High-Altitude Porters",
    stats: "15x 8,000m Peaks",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Elena R.",
    role: "Expedition Doctor",
    stats: "Altitude Medicine Specialist",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
  }
];

export default function Team() {
  return (
    <section className={styles.teamSection}>
      <div className={styles.container}>
        
        <div className={styles.header}>
          <h2>The Elite Roster</h2>
          <p>Your life is in their hands. Meet the world's most experienced high-altitude professionals.</p>
        </div>

        <div className={styles.teamGrid}>
          {team.map((member, index) => (
            <motion.div 
              key={index}
              className={styles.memberCard}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} />
                <div className={styles.hoverOverlay}>
                  <span className={styles.stats}>{member.stats}</span>
                </div>
              </div>
              
              <div className={styles.info}>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
