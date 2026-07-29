import styles from './Experiences.module.css';
import { ArrowRight } from 'lucide-react';

export default function Experiences() {
  return (
    <section className={styles.experiencesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Choose Your Journey</h2>
          <p>Unrivaled adventures curated for every level of explorer.</p>
        </div>
        
        <div className={styles.bentoGrid}>
          {/* Card 1: Expeditions (Tall, Left) */}
          <div className={`${styles.bentoCard} ${styles.tallCard}`}>
            <div className={styles.cardBg} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80)' }}></div>
            <div className={styles.cardOverlay}></div>
            <div className={styles.cardContent}>
              <h3>High-Altitude Expeditions</h3>
              <p>For the world's most elite mountaineers. Conquer K2, Broad Peak, and the giants of the Karakoram.</p>
              <span className={styles.exploreBtn}>Explore <ArrowRight size={20} /></span>
            </div>
          </div>

          {/* Card 2: Treks (Right Top) */}
          <div className={`${styles.bentoCard} ${styles.regularCard}`}>
            <div className={styles.cardBg} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=800&q=80)' }}></div>
            <div className={styles.cardOverlay}></div>
            <div className={styles.cardContent}>
              <h3>Classic Treks & Basecamps</h3>
              <p>Hike the legendary Baltoro Glacier to the spectacular Concordia and K2 Base Camp.</p>
              <span className={styles.exploreBtn}>Explore <ArrowRight size={20} /></span>
            </div>
          </div>

          {/* Card 3: Valleys (Right Bottom) */}
          <div className={`${styles.bentoCard} ${styles.regularCard}`}>
            <div className={styles.cardBg} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80)' }}></div>
            <div className={styles.cardOverlay}></div>
            <div className={styles.cardContent}>
              <h3>Valley & Cultural Tours</h3>
              <p>Discover the rich heritage and lush landscapes of Hunza, Skardu, and the northern valleys.</p>
              <span className={styles.exploreBtn}>Explore <ArrowRight size={20} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
