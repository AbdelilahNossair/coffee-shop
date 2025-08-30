const chefIcon = new URL('../../../assets/images/features-icon-3.png', import.meta.url).href

export default function ChefCard({ name, bio }) {
  return (
    <li className="feature-item">
      <div className="feature-card">
        <div className="card-icon">
          <img src={chefIcon} width="100" height="80" loading="lazy" alt="icon" />
        </div>
        <h3 className="title-2 card-title">{name}</h3>
        <p className="label-1 card-text">{bio}</p>
      </div>
    </li>
  )
}
