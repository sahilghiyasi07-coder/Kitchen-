import React, { useState } from 'react'
import styles from './Reviews.module.css'

const reviews = [
  {
    name: 'Luke Cordova',
    badge: 'Local Guide',
    rating: 5,
    date: '2 months ago',
    text: 'Kitchen747 in west Roseville was a great find. I thought it was cool learning that 747 comes from the 95747 zip code. Our server Dylan did an excellent job — friendly and attentive the whole time. Food was absolutely excellent.',
    highlight: 'Great find in West Roseville',
  },
  {
    name: 'Дмитрий П.',
    badge: 'Local Guide',
    rating: 5,
    date: '1 month ago',
    text: 'Great bar. Nice area and folks. Had the grilled chicken Alfredo, classic cheeseburger, and cheesy kid pizza. They also have a nice backyard and kids playground behind the bar — perfect if you have little ones.',
    highlight: 'Family-friendly with a great backyard',
  },
  {
    name: 'Bill M.',
    badge: 'Local Guide · 678 reviews',
    rating: 4,
    date: '1 month ago',
    text: 'The place looks absolutely beautiful. We were seated within a few minutes. Our server Cody was pleasant. The ambiance is exactly what you want in a neighborhood restaurant — warm, inviting, and full of energy.',
    highlight: 'Beautiful space and great service',
  },
  {
    name: 'Customer Review',
    badge: 'Verified Guest',
    rating: 5,
    date: '1 year ago',
    text: 'Kitchen747 is amazing! Great food, service, and environment. We ordered grilled corn, steak with arugula, buffalo wings and the 747 burger. Would definitely recommend to anyone in the area.',
    highlight: 'Amazing food and atmosphere',
  },
]

const Stars = ({ count }) => (
  <div className={styles.stars}>
    {[...Array(5)].map((_, i) => (
      <span key={i} className={i < count ? styles.starFilled : styles.starEmpty}>★</span>
    ))}
  </div>
)

const Reviews = () => {
  const [active, setActive] = useState(0)

  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.eyebrow}>What Guests Say</span>
          <h2 className={styles.title}>
            <em>Reviews</em>
          </h2>

          <div className={styles.ratingBlock}>
            <div className={styles.bigRating}>4.4</div>
            <div>
              <Stars count={4} />
              <div className={styles.ratingLabel}>Based on 647 reviews</div>
            </div>
          </div>

          <div className={styles.barChart}>
            {[
              { label: '5 ★', pct: 65 },
              { label: '4 ★', pct: 20 },
              { label: '3 ★', pct: 8 },
              { label: '2 ★', pct: 4 },
              { label: '1 ★', pct: 3 },
            ].map((b, i) => (
              <div key={i} className={styles.barRow}>
                <span className={styles.barLabel}>{b.label}</span>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${b.pct}%`, animationDelay: `${i * 0.1}s` }} />
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Kitchen+747+Roseville+CA"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.writeBtn}
          >
            Write a Review
          </a>
        </div>

        <div className={styles.right}>
          <div className={styles.cards}>
            {reviews.map((r, i) => (
              <div
                key={i}
                className={`${styles.card} ${active === i ? styles.activeCard : ''}`}
                onClick={() => setActive(i)}
              >
                <div className={styles.cardTop}>
                  <div className={styles.avatar}>
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className={styles.reviewerName}>{r.name}</div>
                    <div className={styles.reviewerBadge}>{r.badge}</div>
                  </div>
                  <div className={styles.cardDate}>{r.date}</div>
                </div>
                <Stars count={r.rating} />
                <p className={styles.reviewText}>{r.text}</p>
                <div className={styles.highlight}>"{r.highlight}"</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
