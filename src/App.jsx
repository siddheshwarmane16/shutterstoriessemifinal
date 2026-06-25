import SmoothScroll from './components/layout/SmoothScroll'
import Navbar from './components/layout/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import PortfolioSection from './components/sections/PortfolioSection'
import ServicesSection from './components/sections/ServicesSection'
import FeaturedStories from './components/sections/FeaturedStories'
import ClientExperience from './components/sections/ClientExperience'
import InstagramFeed from './components/sections/InstagramFeed'
import Testimonials from './components/sections/Testimonials'
import ContactFooter from './components/sections/ContactFooter'

function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ServicesSection />
        <FeaturedStories />
        <ClientExperience />
        <InstagramFeed />
        <Testimonials />
      </main>
      <ContactFooter />
    </SmoothScroll>
  )
}

export default App
