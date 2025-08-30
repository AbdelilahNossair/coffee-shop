import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Topbar from './components/Topbar'

import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import Chefs from './pages/Chefs'
import Contact from './pages/Contact'
import Blog from './pages/Blog'

export default function App() {
  const location = useLocation();
  return (
    <div id="top">
      <Topbar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/chefs" element={<Chefs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </main>
      {location.pathname !== '/contact' && <Footer />}
      <BackToTop />
    </div>
  )
}
