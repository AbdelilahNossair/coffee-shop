import Hero from '../components/Hero'
import Service from '../components/Service'
import AboutSection from '../components/AboutSection'
import SpecialDish from '../components/SpecialDish'
import MenuSection from '../components/MenuSection'
import Testimonials from '../components/Testimonials'
import Reservation from '../components/Reservation'
import Features from '../components/Features'
import Events from '../components/Events'

export default function Home(){
  return (
    <article>
      <Hero />
      <Service />
      <AboutSection />
      <SpecialDish />
      <MenuSection />
      <Testimonials />
      <Reservation />
      <Features />
      <Events />
    </article>
  )
}
