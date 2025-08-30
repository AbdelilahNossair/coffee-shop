import { Link } from 'react-router-dom'
const service1 = new URL('../../../assets/images/service-1.jpg', import.meta.url).href
const service2 = new URL('../../../assets/images/service-2.jpg', import.meta.url).href
const service3 = new URL('../../../assets/images/service-3.jpg', import.meta.url).href
const shape1 = new URL('../../../assets/images/shape-1.png', import.meta.url).href
const shape2 = new URL('../../../assets/images/shape-2.png', import.meta.url).href

export default function Service(){
  return (
    <section className="section service bg-black-10 text-center" aria-label="service">
      <div className="container">
        <p className="section-subtitle label-2">Flavors For Royalty</p>
        <h2 className="headline-1 section-title">We Offer Top Notch</h2>
        <p className="section-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry lorem Ipsum has been the industrys standard dummy text ever.</p>
        <ul className="grid-list">
          {[{src:service1,alt:'Breakfast',title:'Breakfast'},{src:service2,alt:'Appetizers',title:'Appetizers'},{src:service3,alt:'Drinks',title:'Drinks'}].map((i,idx)=> (
            <li key={idx}>
              <div className="service-card">
                <Link to="/menu" className="has-before hover:shine">
                  <figure className="card-banner img-holder" style={{'--width': 285, '--height': 336}}>
                    <img src={i.src} width="285" height="336" loading="lazy" alt={i.alt} className="img-cover" />
                  </figure>
                </Link>
                <div className="card-content">
                  <h3 className="title-4 card-title"><Link to="/menu">{i.title}</Link></h3>
                  <Link to="/menu" className="btn-text hover-underline label-2">View Menu</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <img src={shape1} width="246" height="412" loading="lazy" alt="shape" className="shape shape-1 move-anim" />
        <img src={shape2} width="343" height="345" loading="lazy" alt="shape" className="shape shape-2 move-anim" />
      </div>
    </section>
  )
}
