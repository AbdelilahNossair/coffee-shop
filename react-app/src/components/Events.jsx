import { Link } from 'react-router-dom'
const e1 = new URL('../../../assets/images/event-1.jpg', import.meta.url).href
const e2 = new URL('../../../assets/images/event-2.jpg', import.meta.url).href
const e3 = new URL('../../../assets/images/event-3.jpg', import.meta.url).href

export default function Events(){
  const cards = [
    {src:e1, date:'2022-09-15', label:'Food, Flavour', title:"Flavour so good you’ll try to eat with your eyes."},
    {src:e2, date:'2022-09-08', label:'Healthy Food', title:"Flavour so good you’ll try to eat with your eyes."},
    {src:e3, date:'2022-09-03', label:'Recipie', title:"Flavour so good you’ll try to eat with your eyes."},
  ]
  return (
    <section className="section event bg-black-10" aria-label="event">
      <div className="container">
        <p className="section-subtitle label-2 text-center">Recent Updates</p>
        <h2 className="section-title headline-1 text-center">Upcoming Event</h2>
        <ul className="grid-list">
          {cards.map((c,idx)=> (
            <li key={idx}>
              <div className="event-card has-before hover:shine">
                <div className="card-banner img-holder" style={{'--width': 350, '--height': 450}}>
                  <img src={c.src} width="350" height="450" loading="lazy" alt={c.title} className="img-cover" />
                  <time className="publish-date label-2" dateTime={c.date}>{new Date(c.date).toLocaleDateString('en-GB')}</time>
                </div>
                <div className="card-content">
                  <p className="card-subtitle label-2 text-center">{c.label}</p>
                  <h3 className="card-title title-2 text-center">{c.title}</h3>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/blog" className="btn btn-primary"><span className="text text-1">View Our Blog</span><span className="text text-2" aria-hidden="true">View Our Blog</span></Link>
      </div>
    </section>
  )
}
