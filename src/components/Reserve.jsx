import React, { useState } from 'react'
import styles from './Reserve.module.css'

const Reserve = () => {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = () => {
    if (!form.name || !form.date) return
    setSubmitted(true)
  }

  return (
    <section id="reserve" className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Join Us</span>
          <h2 className={styles.title}>
            Reserve<br />
            <em>Your Table</em>
          </h2>
          <p className={styles.sub}>
            Book a table for any occasion — date night, family dinner, or just
            a great night out in West Roseville.
          </p>

          <div className={styles.altActions}>
            <a href="tel:9165407999" className={styles.phoneLink}>
              <span className={styles.phonIcon}>☎</span>
              (916) 540-7999
            </a>
            <span className={styles.altOr}>or fill the form</span>
          </div>
        </div>

        <div className={styles.formWrap}>
          {submitted ? (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Request Received!</h3>
              <p className={styles.successSub}>
                We'll confirm your reservation shortly at the number or email you provided.
              </p>
              <button className={styles.resetBtn} onClick={() => setSubmitted(false)}>
                Make Another Reservation
              </button>
            </div>
          ) : (
            <div className={styles.form}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Name</label>
                  <input
                    className={styles.input}
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Phone</label>
                  <input
                    className={styles.input}
                    name="phone"
                    type="tel"
                    placeholder="(916) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Date</label>
                  <input
                    className={styles.input}
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Time</label>
                  <select className={styles.input} name="time" value={form.time} onChange={handleChange}>
                    <option value="">Select time</option>
                    {['11:00 AM','12:00 PM','1:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Guests</label>
                <div className={styles.guestPicker}>
                  {['1','2','3','4','5','6+'].map(n => (
                    <button
                      key={n}
                      className={`${styles.guestBtn} ${form.guests === n ? styles.guestActive : ''}`}
                      onClick={() => setForm({ ...form, guests: n })}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <button className={styles.submitBtn} onClick={handleSubmit}>
                Request Reservation
              </button>
              <p className={styles.disclaimer}>
                We'll confirm within 2 hours by phone or email.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Reserve
