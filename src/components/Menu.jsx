import React, { useState } from 'react'
import styles from './Menu.module.css'

const menuData = {
  Starters: [
    { name: 'Fried Pickles', desc: 'House-battered dill pickles, chipotle ranch', price: '$12', popular: true },
    { name: 'Garlic Parmesan Fries', desc: 'Crispy shoestring fries, garlic aioli, shaved parm', price: '$11', popular: true },
    { name: 'Buffalo Wings', desc: 'Crispy wings, house buffalo sauce, celery, bleu cheese', price: '$16' },
    { name: 'Grilled Corn', desc: 'Street-style elote, cotija, tajin, lime crema', price: '$10' },
  ],
  Mains: [
    { name: '747 Burger', desc: 'Double smash patty, American cheese, special sauce, brioche', price: '$18', popular: true },
    { name: 'Elvis Burger', desc: 'Peanut butter, bacon, banana jam, pickles, brioche bun', price: '$19', popular: true },
    { name: 'French Dip', desc: 'Slow-roasted prime rib, provolone, au jus, hoagie roll', price: '$21' },
    { name: 'Chicken Sandwich', desc: 'Crispy chicken thigh, slaw, pickles, honey butter bun', price: '$17' },
    { name: 'Steak & Arugula', desc: 'Grilled flat iron, wild arugula, lemon vinaigrette, shaved parm', price: '$28' },
    { name: 'Chicken Alfredo', desc: 'Grilled chicken, house-made Alfredo, fettuccine, herbs', price: '$22' },
  ],
  Drinks: [
    { name: 'Martini', desc: 'Your choice of classic gin or vodka, premium vermouth', price: '$14' },
    { name: 'Craft Cocktails', desc: 'Rotating seasonal selection from our bar team', price: '$13–16' },
    { name: 'Local Draft Beer', desc: 'Ask your server for today\'s selection', price: '$8–10' },
    { name: 'Wine by the Glass', desc: 'Curated wine list, reds & whites', price: '$11–15' },
  ],
  Desserts: [
    { name: 'Brussels Sprouts', desc: 'Roasted, balsamic glaze, crispy shallots, lemon zest', price: '$13' },
    { name: 'Cheesy Kid Pizza', desc: 'House-made dough, tomato, mozzarella — great for all ages', price: '$12' },
    { name: 'Grits', desc: 'Stone-ground, house butter, cheddar, chives', price: '$9' },
  ],
}

const Menu = () => {
  const [activeTab, setActiveTab] = useState('Starters')

  return (
    <section id="menu" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>What We Serve</span>
          <h2 className={styles.title}>
            The <em>Menu</em>
          </h2>
          <p className={styles.sub}>
            Modern American flavors, locally inspired, crafted fresh daily.
          </p>
        </div>

        <div className={styles.tabs}>
          {Object.keys(menuData).map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.items}>
          {menuData[activeTab].map((item, i) => (
            <div
              key={i}
              className={styles.item}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className={styles.itemLeft}>
                {item.popular && (
                  <span className={styles.popularTag}>Popular</span>
                )}
                <div className={styles.itemName}>{item.name}</div>
                <div className={styles.itemDesc}>{item.desc}</div>
              </div>
              <div className={styles.itemPrice}>{item.price}</div>
            </div>
          ))}
        </div>

        <div className={styles.disclaimer}>
          <div className={styles.disclaimerLine} />
          Menu highlights shown · Full menu at kitchen747.com
          <div className={styles.disclaimerLine} />
        </div>
      </div>
    </section>
  )
}

export default Menu
