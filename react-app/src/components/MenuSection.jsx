import { Link } from 'react-router-dom'
const m1 = new URL('../../../assets/images/menu-1.png', import.meta.url).href
const m2 = new URL('../../../assets/images/menu-2.png', import.meta.url).href
const m3 = new URL('../../../assets/images/menu-3.png', import.meta.url).href
const m4 = new URL('../../../assets/images/menu-4.png', import.meta.url).href
const m5 = new URL('../../../assets/images/menu-5.png', import.meta.url).href
const m6 = new URL('../../../assets/images/menu-6.png', import.meta.url).href
const shape5 = new URL('../../../assets/images/shape-5.png', import.meta.url).href
const shape6 = new URL('../../../assets/images/shape-6.png', import.meta.url).href

export default function MenuSection(){
  const items = [
    {src:m1, title:'Greek Salad', badge:'Seasonal', price:'MAD 25.50', desc:'Tomatoes, green bell pepper, sliced cucumber onion, olives, and feta cheese.'},
    {src:m2, title:'Lasagne', price:'MAD 40.00', desc:'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices'},
    {src:m3, title:'Butternut Pumpkin', price:'MAD 10.00', desc:'Typesetting industry lorem Lorem Ipsum is simply dummy text of the priand.'},
    {src:m4, title:'Tokusen Wagyu', badge:'New', price:'MAD 39.00', desc:'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices.'},
    {src:m5, title:'Olivas Rellenas', price:'MAD 25.00', desc:'Avocados with crab meat, red onion, crab salad stuffed red bell pepper and green bell pepper.'},
    {src:m6, title:'Opu Fish', price:'MAD 49.00', desc:'Vegetables, cheeses, ground meats, tomato sauce, seasonings and spices'},
  ]
  return (
    <section className="section menu" aria-label="menu-label" id="menu">
      <div className="container">
        <p className="section-subtitle text-center label-2">Special Selection</p>
        <h2 className="headline-1 section-title text-center">Delicious Menu</h2>
        <ul className="grid-list">
          {items.map((it,idx)=> (
            <li key={idx}>
              <div className="menu-card hover:card">
                <figure className="card-banner img-holder" style={{'--width': 100, '--height': 100}}>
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
        <p className="menu-text text-center">During winter daily from <span className="span">7:00 pm</span> to <span className="span">9:00 pm</span></p>
        <Link to="/menu" className="btn btn-primary"><span className="text text-1">View All Menu</span><span className="text text-2" aria-hidden="true">View All Menu</span></Link>
        <img src={shape5} width="921" height="1036" loading="lazy" alt="shape" className="shape shape-2 move-anim" />
        <img src={shape6} width="343" height="345" loading="lazy" alt="shape" className="shape shape-3 move-anim" />
      </div>
    </section>
  )
}
