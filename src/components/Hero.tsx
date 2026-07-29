"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Film } from 'lucide-react';
import styles from './Hero.module.css';

// Bright, joyful, realistic placeholders as requested
const imagesColumn1 = [
  "https://images.unsplash.com/photo-1522199670076-2852f80289c3?auto=format&fit=crop&w=600&q=80", // Joyful hiker
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80", // Bright nature
  "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80", // Sunny coffee by tent
];

const imagesColumn2 = [
  "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=600&q=80", // Snowy sunny peak
  "https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=600&q=80", // Group of friends on mountain
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80", // Epic valley bright
];

const imagesColumn3 = [
  "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=600&q=80", // Colorful jeep/bus
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80", // Turquoise lake
  "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=600&q=80", // Happy camper
];

// Combine them so we have enough height to scroll seamlessly
const col1 = [...imagesColumn1, ...imagesColumn1, ...imagesColumn1, ...imagesColumn1];
const col2 = [...imagesColumn2, ...imagesColumn2, ...imagesColumn2, ...imagesColumn2];
const col3 = [...imagesColumn3, ...imagesColumn3, ...imagesColumn3, ...imagesColumn3];

export default function Hero() {
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const controls1 = useAnimation();
  const controls2 = useAnimation();
  const controls3 = useAnimation();

  // The initial slow creep animation
  useEffect(() => {
    if (!isRolling && !hasRolled) {
      controls1.start({ y: ["0%", "-33.33%"], transition: { repeat: Infinity, duration: 25, ease: "linear" } });
      controls2.start({ y: ["-33.33%", "0%"], transition: { repeat: Infinity, duration: 30, ease: "linear" } });
      controls3.start({ y: ["0%", "-33.33%"], transition: { repeat: Infinity, duration: 28, ease: "linear" } });
    }
  }, [isRolling, hasRolled, controls1, controls2, controls3]);

  const handleRoll = () => {
    if (isRolling) return;
    setIsRolling(true);
    setHasRolled(true);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }

    // Fast spin animation with motion blur effect class
    // We animate far down the strip and snap
    controls1.start({
      y: ["0%", "-75%"],
      transition: { duration: 3, ease: "easeInOut" }
    });
    controls2.start({
      y: ["-75%", "0%"],
      transition: { duration: 3.5, ease: "easeInOut" }
    });
    controls3.start({
      y: ["0%", "-75%"],
      transition: { duration: 3.2, ease: "easeInOut" }
    }).then(() => {
      setIsRolling(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    });
  };

  return (
    <div className={styles.heroContainer}>
      <audio ref={audioRef} src="/sounds/projector.mp3" preload="auto" loop />

      {/* Film strips container */}
      <div className={styles.stripsWrapper}>
        
        {/* Column 1 */}
        <div className={styles.stripColumn}>
          <motion.div className={`${styles.stripTrack} ${isRolling ? styles.motionBlur : ''}`} animate={controls1}>
            {col1.map((src, i) => (
              <div key={`col1-${i}`} className={styles.frame}>
                <img src={src} alt="Karakoram adventure" className={styles.image} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Column 2 */}
        <div className={styles.stripColumn}>
          <motion.div className={`${styles.stripTrack} ${isRolling ? styles.motionBlur : ''}`} animate={controls2}>
            {col2.map((src, i) => (
              <div key={`col2-${i}`} className={styles.frame}>
                <img src={src} alt="Karakoram adventure" className={styles.image} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Column 3 */}
        <div className={styles.stripColumn}>
          <motion.div className={`${styles.stripTrack} ${isRolling ? styles.motionBlur : ''}`} animate={controls3}>
            {col3.map((src, i) => (
              <div key={`col3-${i}`} className={styles.frame}>
                <img src={src} alt="Karakoram adventure" className={styles.image} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Foreground Overlay UI */}
      <div className={styles.overlay}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            {hasRolled && !isRolling ? "The Haramosh Pass Expedition" : "Conquer the Karakoram"}
          </h1>
          <p className={styles.subtitle}>
            Premium expeditions, high-altitude treks, and cultural journeys into the heart of Pakistan.
          </p>
          
          <div className={styles.buttonGroup}>
            <button 
              className={`${styles.button} ${styles.primaryBtn}`} 
              onClick={handleRoll}
              disabled={isRolling}
            >
              <Film size={20} className={isRolling ? styles.spinningIcon : ''} />
              <span>{isRolling ? "Rolling..." : hasRolled ? "Roll Again" : "Discover Your Journey"}</span>
            </button>
            
            {hasRolled && !isRolling && (
              <button className={`${styles.button} ${styles.secondaryBtn}`}>
                Explore This Expedition
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
