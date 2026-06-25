import { motion } from 'framer-motion';
import './PortfolioSection.css';

const images = [
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1546708419-f538740c03c5?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop',
];

export default function PortfolioSection() {
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="container">
        
        <div className="portfolio-header">
          <span className="subtitle">Selected Works</span>
          <h2 className="title-xl" style={{ fontSize: '3rem' }}>Portfolio</h2>
        </div>

        <div className="portfolio-grid">
          {images.map((img, index) => (
            <motion.div 
              className="portfolio-item" 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
            >
              <img src={img} alt={`Portfolio ${index + 1}`} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
