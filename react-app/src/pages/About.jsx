import AboutSection from '../components/AboutSection'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'

export default function About(){
  return (
    <article>
      <section className="section text-center page-hero-gap pb-0" aria-label="about-hero">
        <div className="container">
          <p className="section-subtitle label-2">Our Story</p>
          <h1 className="headline-1 section-title">About Dar Yemma</h1>
          <p className="section-text" style={{ marginBottom: '0.75rem' }}>We craft memorable dining experiences with seasonal flavors.</p>
        </div>
      </section>

      <AboutSection />
      <Features />
      <Testimonials />
    </article>
  )
}
