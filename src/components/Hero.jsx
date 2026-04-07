import React, { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

const Hero = () => {
  const taglineRef = useRef(null)

  return (
    <section id="hero" className={styles.hero}>
      {/* Background geometric accent */}
      <div className={styles.bgAccent} />
      <div className={styles.bgCircle} />

      <div className={styles.content}>
        <div className={`${styles.eyebrow} animate-fadeIn`}>
          <span className={styles.dot} />
          Roseville, CA · 95747
          <span className={styles.dot} />
        </div>

        <h1 className={`${styles.headline} animate-fadeUp delay-100`}>
          Where Every<br />
          <em className={styles.italic}>Bite Tells</em><br />
          A Story
        </h1>

        <p className={`${styles.sub} animate-fadeUp delay-300`}>
          Modern American cuisine in the heart of West Roseville.
          Crafted with intention. Served with warmth.
        </p>

        <div className={`${styles.actions} animate-fadeUp delay-400`}>
          <a href="#menu" className={styles.primaryBtn}>
            Explore Menu
          </a>
          <a href="#reserve" className={styles.secondaryBtn}>
            Reserve a Table
          </a>
        </div>

        <div className={`${styles.stats} animate-fadeUp delay-500`}>
          <div className={styles.stat}>
            <span className={styles.statNum}>4.4</span>
            <span className={styles.statLabel}>Rating</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>647</span>
            <span className={styles.statLabel}>Reviews</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>$20–30</span>
            <span className={styles.statLabel}>Per Person</span>
          </div>
        </div>
      </div>

      <div className={`${styles.imageWrap} animate-scaleIn delay-200`}>
        <div className={styles.imageCard}>
          <div className={styles.imageInner}>
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
              alt="Kitchen 747 restaurant interior"
            />
          </div>
          <div className={styles.imageBadge}>
            <span>Open Now</span>
            <span className={styles.badgeDot} />
          </div>
        </div>
        <div className={styles.floatingCard}>
          <div className={styles.fcIcon}>★</div>
          <div>
            <div className={styles.fcTitle}>Top Rated</div>
            <div className={styles.fcSub}>West Roseville</div>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}

export default Hero
