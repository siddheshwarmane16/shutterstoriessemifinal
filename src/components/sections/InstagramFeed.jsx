import { motion } from 'framer-motion';
import './InstagramFeed.css';

const feed = [
  { id: 1, img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop' },
  { id: 2, img: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1974&auto=format&fit=crop' },
  { id: 3, img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop' },
  { id: 4, img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, img: 'https://images.unsplash.com/photo-1546708419-f538740c03c5?q=80&w=2070&auto=format&fit=crop' }
];

export default function InstagramFeed() {
  return (
    <section className="instagram-section">
      <div className="instagram-header">
        <motion.span 
          className="instagram-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          @jamesanderson.photo
        </motion.span>
        <motion.h2 
          className="heading-lg instagram-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          FOLLOW MY JOURNEY
        </motion.h2>
      </div>

      <div className="instagram-grid">
        {feed.map((post, index) => (
          <motion.a 
            href="#" 
            key={post.id}
            className="insta-item"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <div className="insta-image-wrapper">
              <img src={post.img} alt={`Instagram Post ${post.id}`} loading="lazy" />
              <div className="insta-overlay">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="insta-icon">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
      
      <motion.div 
        style={{ marginTop: '4rem' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        <a href="#" className="magnetic-btn">Follow on Instagram</a>
      </motion.div>
    </section>
  );
}
