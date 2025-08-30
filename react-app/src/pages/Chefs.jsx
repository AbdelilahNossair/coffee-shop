import ChefCard from '../components/ChefCard'

export default function Chefs(){
  const chefs = [
    { name: 'Chef A. Smith', bio: 'Expert in seasonal cuisine and artisan baking.' },
    { name: 'Chef B. Lee', bio: 'Fusion flavors with classic techniques.' },
    { name: 'Chef C. Gomez', bio: 'Sustainable sourcing and bold tastes.' },
  ]
  return (
    <article>
      <section className="section text-center page-hero-gap" aria-label="chefs-hero">
        <div className="container">
          <p className="section-subtitle label-2">Team</p>
          <h1 className="headline-1 section-title">Our Chefs</h1>
          <p className="section-text">Meet the culinary artists behind our kitchen.</p>
        </div>
      </section>

      <section className="section features text-center" aria-label="chefs-list">
        <div className="container">
          <ul className="grid-list">
            {chefs.map((chef, i) => <ChefCard key={i} {...chef} />)}
          </ul>
        </div>
      </section>
    </article>
  )
}
