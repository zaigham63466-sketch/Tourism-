import styles from './Footer.module.css';
import { ArrowRight, Mountain } from 'lucide-react';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        <div className={styles.topSection}>
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              <Mountain size={32} strokeWidth={1.5} />
              <span>KARAKORAM</span>
            </div>
            <p className={styles.brandTagline}>The absolute pinnacle of high-altitude mountaineering and guided exploration.</p>
          </div>

          <div className={styles.newsletterCol}>
            <h3>Join the Expedition</h3>
            <p>Exclusive itineraries and dispatch reports from the world's highest peaks, delivered to your inbox.</p>
            <div className={styles.inputGroup}>
              <input type="email" placeholder="Enter your email" className={styles.emailInput} />
              <button className={styles.submitBtn}>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.linksSection}>
          <div className={styles.linkGroup}>
            <h4>Expeditions</h4>
            <ul>
              <li><a href="#">K2 Summit</a></li>
              <li><a href="#">Broad Peak</a></li>
              <li><a href="#">Gasherbrum I & II</a></li>
              <li><a href="#">K2 Basecamp Trek</a></li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h4>Company</h4>
            <ul>
              <li><a href="#">Our Team</a></li>
              <li><a href="#">Safety Record</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h4>Support</h4>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Equipment List</a></li>
              <li><a href="#">Training Guide</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p className={styles.copyright}>&copy; {new Date().getFullYear()} Karakoram Expeditions. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
