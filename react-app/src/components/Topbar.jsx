export default function Topbar(){
  return (
    <div className="topbar">
      <div className="container">
        <address className="topbar-item">
          <div className="icon"><ion-icon name="location-outline" aria-hidden="true"></ion-icon></div>
          <span className="span">Villa 228 Assif C Avenue 18 Novembre, Rue Naïm, Assif D, Marrakech</span>
        </address>
        <div className="separator"></div>
        <div className="topbar-item item-2">
          <div className="icon"><ion-icon name="time-outline" aria-hidden="true"></ion-icon></div>
          <span className="span">Daily : 7:30 am to 11:00 pm</span>
        </div>
        <a href="tel:+11234567890" className="topbar-item link">
          <div className="icon"><ion-icon name="call-outline" aria-hidden="true"></ion-icon></div>
          <span className="span">+212 524-291300</span>
        </a>
        <div className="separator"></div>
        <a href="mailto:booking@restaurant.com" className="topbar-item link">
          <div className="icon"><ion-icon name="mail-outline" aria-hidden="true"></ion-icon></div>
          <span className="span">booking@restaurant.com</span>
        </a>
      </div>
    </div>
  )
}
