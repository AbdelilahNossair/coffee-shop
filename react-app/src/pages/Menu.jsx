import { useState } from 'react'

const menu1 = new URL('../../../assets/images/menu-1.png', import.meta.url).href
const menu2 = new URL('../../../assets/images/menu-2.png', import.meta.url).href
const menu3 = new URL('../../../assets/images/menu-3.png', import.meta.url).href
const menu4 = new URL('../../../assets/images/menu-4.png', import.meta.url).href
const menu5 = new URL('../../../assets/images/menu-5.png', import.meta.url).href
const menu6 = new URL('../../../assets/images/menu-6.png', import.meta.url).href

const CATEGORIES = ['Breakfast', 'Appetizers', 'Drinks']
const MENU_DATA = {
  Breakfast: [
    { src: menu1, title: 'Greek Salad', badge: 'Seasonal', price: 'MAD 25.50', desc: 'Tomatoes, green bell pepper, sliced cucumber onion, olives, and feta cheese.' },
    { src: menu3, title: 'Butternut Pumpkin', price: 'MAD 10.00', desc: 'Typesetting industry lorem Lorem Ipsum is simply dummy text of the priand.' },
    { src: menu6, title: 'Opu Fish', price: 'MAD 49.00', desc: 'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices' }
  ],
  Appetizers: [
    { src: menu2, title: 'Lasagne', price: 'MAD 40.00', desc: 'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices' },
    { src: menu5, title: 'Olivas Rellenas', price: 'MAD 25.00', desc: 'Avocados with crab meat, red onion, crab salad stuffed red bell pepper and green bell pepper.' },
    { src: menu4, title: 'Tokusen Wagyu', badge: 'New', price: 'MAD 39.00', desc: 'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices.' }
  ],
  Drinks: [
    { src: menu3, title: 'Pumpkin Smoothie', price: 'MAD 12.00', desc: 'Creamy pumpkin base, spices, and sweetness for a comforting sip.' },
    { src: menu1, title: 'Cucumber Cooler', price: 'MAD 9.00', desc: 'Refreshing cucumber with mint and a splash of lime.' },
    { src: menu2, title: 'House Lemonade', badge: 'Popular', price: 'MAD 8.50', desc: 'Freshly squeezed lemons, balanced sweetness, and crushed ice.' }
  ]
}

export default function Menu(){
  const [active, setActive] = useState(CATEGORIES[0])
  const items = MENU_DATA[active]

  return (
    <article>
      <section className="section text-center page-hero-gap pb-0" aria-label="menu-hero">
        <div className="container">
          <p className="section-subtitle label-2">Special Selection</p>
          <h1 className="headline-1 section-title">Our Menu</h1>
          <p className="section-text" style={{ marginBottom: '0.75rem' }}>Browse our full selection of seasonal dishes, crafted with care.</p>
        </div>
      </section>

      <section className="section menu pt-0" aria-label="menu-list">
        <div className="container">
          <div className="text-center">
            <ul className="menu-tab-list">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button
                    className={`btn ${active === cat ? 'btn-primary' : 'btn-secondary'}`}
                    aria-pressed={active === cat}
                    onClick={() => setActive(cat)}
                  >
                    <span className="text text-1">{cat}</span>
                    <span className="text text-2" aria-hidden="true">{cat}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid-list">
            {items.map((it, idx) => (
              <li key={idx}>
                <div className="menu-card hover:card">
                  <figure className="card-banner img-holder" style={{ '--width': 100, '--height': 100 }}>
                    <img src={it.src} width="100" height="100" loading="lazy" alt={it.title} className="img-cover" />
                  </figure>
                  <div>
                    <div className="title-wrapper">
                      <h3 className="title-3"><a href="#" className="card-title">{it.title}</a></h3>
                      {it.badge && <span className="badge label-1">{it.badge}</span>}
                      <span className="span title-2">{it.price}</span>
                    </div>
                    <p className="card-text label-1">{it.desc}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
