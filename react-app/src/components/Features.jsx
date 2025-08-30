const i1 = new URL('../../../assets/images/features-icon-1.png', import.meta.url).href
const i2 = new URL('../../../assets/images/features-icon-2.png', import.meta.url).href
const i3 = new URL('../../../assets/images/features-icon-3.png', import.meta.url).href
const i4 = new URL('../../../assets/images/features-icon-4.png', import.meta.url).href
const s7 = new URL('../../../assets/images/shape-7.png', import.meta.url).href
const s8 = new URL('../../../assets/images/shape-8.png', import.meta.url).href

export default function Features(){
  const items = [
    {src:i1, title:'Hygienic Food'},
    {src:i2, title:'Fresh Environment'},
    {src:i3, title:'Skilled Chefs'},
    {src:i4, title:'Event & Party'},
  ]
  return (
    <section className="section features text-center" aria-label="features">
      <div className="container">
        <p className="section-subtitle label-2">Why Choose Us</p>
        <h2 className="headline-1 section-title">Our Strength</h2>
        <ul className="grid-list">
          {items.map((it,idx)=> (
            <li className="feature-item" key={idx}>
              <div className="feature-card">
                <div className="card-icon"><img src={it.src} width="100" height="80" loading="lazy" alt="icon" /></div>
                <h3 className="title-2 card-title">{it.title}</h3>
                <p className="label-1 card-text">Lorem Ipsum is simply dummy printing and typesetting.</p>
              </div>
            </li>
          ))}
        </ul>
        <img src={s7} width="208" height="178" loading="lazy" alt="shape" className="shape shape-1" />
        <img src={s8} width="120" height="115" loading="lazy" alt="shape" className="shape shape-2" />
      </div>
    </section>
  )
}
