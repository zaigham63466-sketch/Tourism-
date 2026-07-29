"use client";

import styles from './Introduction.module.css';
import { Mountain, ShieldCheck, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Introduction() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const mountainY = useTransform(scrollYProgress, [0, 1], [80, -120]);

  return (
    <section className={styles.introSection} ref={containerRef}>
      <div className={styles.contentContainer}>
        <motion.div className={styles.textWrapper} style={{ y: textY }}>
          <motion.h2 
            initial={{ opacity: 0, y: 40 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.8 }} 
            className={styles.subheadline}
          >
            Your Gateway to the Karakoram
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 120 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} 
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className={styles.headline}
          >
            <span className={styles.gradientText}>The Ultimate</span><br />
            Ascent.
          </motion.h1>
        </motion.div>

        {/* The K2 Cutout */}
        <motion.div className={styles.imageWrapper} style={{ y: mountainY }}>
          <img 
            src="/images/k2-cutout.png" 
            alt="K2 Peak" 
            className={styles.k2Cutout} 
          />
        </motion.div>

        {/* Paragraph moved below mountain */}
        <motion.p 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className={styles.bottomParagraph}
        >
          World-class guiding. Uncompromised safety. Experience the majesty of K2 and the untouched beauty of Northern Pakistan with the region's most elite expedition team.
        </motion.p>
        
        <div className={styles.featuresRow}>
          <div className={styles.featureItem}>
            <div className={styles.iconBox}><Mountain size={28} /></div>
            <h3>Expert Local Guides</h3>
            <p>Decades of experience navigating the Karakoram.</p>
          </div>
          <div className={styles.featureItem}>
            <div className={styles.iconBox}><Star size={28} /></div>
            <h3>Premium Itineraries</h3>
            <p>White-glove service in the world's harshest environments.</p>
          </div>
          <div className={styles.featureItem}>
            <div className={styles.iconBox}><ShieldCheck size={28} /></div>
            <h3>Uncompromised Safety</h3>
            <p>100% safety record with top-tier medical protocols.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
