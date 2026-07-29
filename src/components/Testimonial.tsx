"use client";

import styles from './Testimonial.module.css';
import { motion } from 'framer-motion';

export default function Testimonial() {
  return (
    <section className={styles.testimonialSection}>
      <div className={styles.container}>
        <motion.div 
          className={styles.quoteWrapper}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className={styles.quoteMark}>"</p>
          <blockquote className={styles.quoteText}>
            They didn't just guide me to the summit of the Savage Mountain.<br/>
            <span className={styles.highlight}>They brought me back alive.</span>
          </blockquote>
          <div className={styles.authorInfo}>
            <p className={styles.authorName}>Jonathan E.</p>
            <p className={styles.authorDetail}>K2 Summit Expedition '23</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
