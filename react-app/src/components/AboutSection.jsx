import { Link } from 'react-router-dom'
const banner = new URL('../../../assets/images/about-banner.jpg', import.meta.url).href
const abs1 = new URL('../../../assets/images/about-abs-image.jpg', import.meta.url).href
const badge2 = new URL('../../../assets/images/badge-2.png', import.meta.url).href
const shape3 = new URL('../../../assets/images/shape-3.png', import.meta.url).href

export default function AboutSection(){
  return (
    <section className="section about text-center pt-0" aria-labelledby="about-label" id="about">
      <div className="container">
        <div className="about-content">
          <p className="label-2 section-subtitle" id="about-label">Our Story</p>
          <h2 className="headline-1 section-title">Every Flavor Tells a Story</h2>
          <p className="section-text">Lorem Ipsum is simply dummy text of the printingand typesetting industry lorem Ipsum has been the industrys standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book It has survived not only five centuries, but also the leap into.</p>
          <div className="contact-label">Book Through Call</div>
          <a href="tel:+804001234567" className="body-1 contact-number hover-underline">+80 (400) 123 4567</a>
          <Link to="/about" className="btn btn-primary"><span className="text text-1">Read More</span><span className="text text-2" aria-hidden="true">Read More</span></Link>
        </div>
        <figure className="about-banner">
          <img src={banner} width="570" height="570" loading="lazy" alt="about banner" className="w-100" />
          <div className="abs-img abs-img-1 has-before">
            <img src={abs1} width="285" height="285" loading="lazy" alt="" className="w-100" />
          </div>
          <div className="abs-img abs-img-2 has-before">
            <img src={badge2} width="133" height="134" loading="lazy" alt="" />
          </div>
        </figure>
        <img src={shape3} width="197" height="194" loading="lazy" alt="" className="shape" />
      </div>
    </section>
  )
}
