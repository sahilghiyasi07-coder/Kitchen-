import React from 'react'
import styles from './Footer.module.css'

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoNum}>747</span>
            <span className={styles.logoText}>Kitchen</span>
          </div>
          <p className={styles.tagline}>
            Modern American dining in the heart<br />of West Roseville, California.
          </p>
        </div>

        <div className={styles.cols}>
          <div className={styles.col}>
            <div className={styles.colTitle}>Visit</div>
            <div className={styles.colItem}>2320 Pleasant Grove Blvd</div>
            <div className={styles.colItem}>Roseville, CA 95747</div>
            <div className={styles.colItem} style={{marginTop:'8px'}}>Open Daily</div>
            <div className={styles.colItem}>Closes 9 PM</div>
          </div>
          <div className={styles.col}>
            <div className={styles.colTitle}>Contact</div>
            <a href="tel:9165407999" className={styles.colLink}>(916) 540-7999</a>
            <a href="https://kitchen747.com" className={styles.colLink} target="_blank" rel="noopener noreferrer">
              kitchen747.com
            </a>
          </div>
          <div className={styles.col}>
            <div className={styles.colTitle}>Navigate</div>
            {['Menu', 'About', 'Reviews', 'Reserve'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className={styles.colLink}>{l}</a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Kitchen 747. All rights reserved.</span>
        <span>Roseville, CA · 95747</span>
      </div>
    </div>
  </footer>
)

export default Footer
