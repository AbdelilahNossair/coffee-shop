import { useEffect, useRef, useState } from 'react'

const slide1 = new URL('../../../assets/images/hero-slider-1.jpg', import.meta.url).href
const slide2 = new URL('../../../assets/images/hero-slider-2.jpg', import.meta.url).href
const slide3 = new URL('../../../assets/images/hero-slider-3.jpg', import.meta.url).href
const heroIcon = new URL('../../../assets/images/hero-icon.png', import.meta.url).href

export default function Hero(){
  const slides = [slide1, slide2, slide3]
  const [index, setIndex] = useState(0)
  const timer = useRef(null)
  const next = () => setIndex(i => (i+1)%slides.length)
  const prev = () => setIndex(i => (i-1+slides.length)%slides.length)

  useEffect(()=>{
    timer.current && clearInterval(timer.current)
    timer.current = setInterval(next, 7000)
    return ()=> { timer.current && clearInterval(timer.current) }
  },[index])

  return (
    <section className="hero text-center" aria-label="home" id="home">
      <ul className="hero-slider" data-hero-slider>
        {slides.map((src, i)=> (
          <li key={i} className={`slider-item${i===index ? ' active' : ''}`} data-hero-slider-item>
            <div className="slider-bg"><img src={src} width="1880" height="950" alt="" className="img-cover" /></div>
            <p className="label-2 section-subtitle slider-reveal">Tradational & Hygine</p>
            <h1 className="display-1 hero-title slider-reveal">For the love of <br/> delicious food</h1>
            <p className="body-2 hero-text slider-reveal">Come with family & feel the joy of mouthwatering food</p>
            <a href="/menu" className="btn btn-primary slider-reveal">
              <span className="text text-1">View Our Menu</span>
              <span className="text text-2" aria-hidden="true">View Our Menu</span>
            </a>
          </li>
        ))}
      </ul>
      <button className="slider-btn prev" aria-label="slide to previous" onClick={prev}>
        <ion-icon name="chevron-back"></ion-icon>
      </button>
      <button className="slider-btn next" aria-label="slide to next" onClick={next}>
        <ion-icon name="chevron-forward"></ion-icon>
      </button>
      <a href="/contact" className="hero-btn has-after">
        <img src={heroIcon} width="48" height="48" alt="booking icon" />
        <span className="label-2 text-center span">Book A Table</span>
      </a>
    </section>
  )
}
