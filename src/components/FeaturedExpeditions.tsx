"use client";

import styles from './FeaturedExpeditions.module.css';
import { ArrowRight, Mountain, Clock, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';

const expeditions = [
  {
    title: "K2 Summit Expedition",
    description: "The ultimate mountaineering challenge. A 60-day grueling ascent of the Savage Mountain, reserved strictly for world-class alpinists with significant 8,000m experience.",
    image: "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=1200&q=80",
    stats: {
      elevation: "8,611m",
      duration: "60 Days",
      difficulty: "Extreme"
    }
  },
  {
    title: "K2 Basecamp Trek",
    description: "Hike the legendary Baltoro Glacier to Concordia, the 'Throne Room of the Mountain Gods'. Sleep beneath four 8,000m peaks on the world's most spectacular trek.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
    stats: {
      elevation: "5,150m",
      duration: "21 Days",
      difficulty: "Strenuous"
    }
  }
];

export default function FeaturedExpeditions() {
  return (
    <section className={styles.featuredSection}>
      <div className={styles.container}>
        
        <div className={styles.sectionHeader}>
          <h2>Signature Itineraries</h2>
          <p>The pinnacle of high-altitude adventure.</p>
        </div>

        <div className={styles.expeditionsList}>
          {expeditions.map((exp, index) => (
            <article 
              key={index} 
              className={`${styles.expeditionRow} ${index % 2 !== 0 ? styles.rowReverse : ''}`}
            >
              {/* Image Half */}
              <div className={styles.imageHalf}>
                <motion.div 
                  className={styles.imageContainer}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <img src={exp.image} alt={exp.title} />
                </motion.div>
              </div>

              {/* Text Half */}
              <div className={styles.textHalf}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <h3 className={styles.title}>{exp.title}</h3>
                  <p className={styles.description}>{exp.description}</p>
                  
                  <div className={styles.statsGrid}>
                    <div className={styles.statItem}>
                      <Mountain size={20} className={styles.statIcon} />
                      <div className={styles.statText}>
                        <span className={styles.statLabel}>Max Elevation</span>
                        <span className={styles.statValue}>{exp.stats.elevation}</span>
                      </div>
                    </div>
                    <div className={styles.statItem}>
                      <Clock size={20} className={styles.statIcon} />
                      <div className={styles.statText}>
                        <span className={styles.statLabel}>Duration</span>
                        <span className={styles.statValue}>{exp.stats.duration}</span>
                      </div>
                    </div>
                    <div className={styles.statItem}>
                      <BarChart size={20} className={styles.statIcon} />
                      <div className={styles.statText}>
                        <span className={styles.statLabel}>Difficulty</span>
                        <span className={styles.statValue}>{exp.stats.difficulty}</span>
                      </div>
                    </div>
                  </div>

                  <button className={styles.viewBtn}>
                    View Itinerary <ArrowRight size={20} />
                  </button>
                </motion.div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
