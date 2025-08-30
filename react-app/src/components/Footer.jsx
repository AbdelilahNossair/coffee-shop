const logoUrl = new URL('../../../assets/images/logo.png', import.meta.url).href
const footerBg = new URL('../../../assets/images/footer-bg.jpg', import.meta.url).href

export default function Footer() {
  return (
    <footer className="footer section has-bg-image text-center" style={{backgroundImage: `url('${footerBg}')`}}>
      <div className="container">
        <div className="footer-top grid-list">
          <div className="footer-brand has-before has-after">
            <a href="/" className="logo"><img src={logoUrl} width="350" height="150" loading="lazy" alt="Dar Yemma home" /></a>
            <address className="body-4">Villa 228 Assif C Avenue 18 Novembre, Rue Naïm, Assif D, Marrakech</address>
            <a href="mailto:booking@Dar Yemma.com" className="body-4 contact-link">booking@Dar Yemma.com</a>
            <a href="tel:+88123123456" className="body-4 contact-link">Booking Request : +212 524-291300</a>
            <p className="body-4">Open : 07:30 am - 11:00 pm</p>
            
          </div>
          <ul className="footer-list">
            <li><a href="/" className="label-2 footer-link hover-underline">Home</a></li>
            <li><a href="/menu" className="label-2 footer-link hover-underline">Menus</a></li>
            <li><a href="/about" className="label-2 footer-link hover-underline">About Us</a></li>
            <li><a href="/chefs" className="label-2 footer-link hover-underline">Our Chefs</a></li>
            <li><a href="/contact" className="label-2 footer-link hover-underline">Contact</a></li>
          </ul>
          <ul className="footer-list">
            <li><a href="#" className="label-2 footer-link hover-underline">Facebook</a></li>
            <li><a href="#" className="label-2 footer-link hover-underline">Instagram</a></li>
            <li><a href="#" className="label-2 footer-link hover-underline">Twitter</a></li>
            <li><a href="#" className="label-2 footer-link hover-underline">Youtube</a></li>
            <li><a href="#" className="label-2 footer-link hover-underline">Google Map</a></li>
          </ul>
        </div>
        <div className="footer-bottom">
          <p className="copyright">&copy; 2025 Dar Yemma. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
