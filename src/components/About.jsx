import React from 'react'
import styles from './About.module.css'

const About = () => {
  const features = [
    { icon: '◎', label: 'Dine-In', desc: 'Warm, welcoming atmosphere with full table service' },
    { icon: '◈', label: 'Takeout', desc: 'Quick, easy pickup for your favorite dishes' },
    { icon: '◉', label: 'Delivery', desc: 'Fresh to your door through our delivery partners' },
    { icon: '⬡', label: 'Bar', desc: 'Full bar with craft cocktails, wine & local draft' },
  ]

  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.imageCol}>
          <div className={styles.imageStack}>
            <div className={styles.imgMain}>
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
                alt="Kitchen 747 food"
              />
            </div>
            <div className={styles.imgSecond}>
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80"
                alt="Craft cocktails"
              />
            </div>
            <div className={styles.yearTag}>
              <span className={styles.yearNum}>747</span>
              <span className={styles.yearLabel}>zip 95747</span>
            </div>
          </div>
        </div>

        <div className={styles.contentCol}>
          <span className={styles.eyebrow}>Our Story</span>
          <h2 className={styles.title}>
            Named After<br />
            <em>Our Community</em>
          </h2>
          <p className={styles.body}>
            The name Kitchen 747 isn't random — it comes from our zip code, 95747, right here in West Roseville.
            We're a neighborhood restaurant built for neighbors: friendly faces, great food, and the kind of
            energy that makes you want to stay a little longer.
          </p>
          <p className={styles.body}>
            With a beautiful indoor space, a lively bar, and a backyard patio complete with a kids' playground,
            there's something for everyone at Kitchen 747.
          </p>

          <div className={styles.features}>
            {features.map((f, i) => (
              <div key={i} className={styles.feature}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <div>
                  <div className={styles.featureLabel}>{f.label}</div>
                  <div className={styles.featureDesc}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Address</span>
              <span className={styles.infoVal}>2320 Pleasant Grove Blvd, Roseville CA 95747</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Hours</span>
              <span className={styles.infoVal}>Open Daily · Closes 9 PM</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Phone</span>
              <a href="tel:9165407999" className={styles.infoLink}>(916) 540-7999</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
