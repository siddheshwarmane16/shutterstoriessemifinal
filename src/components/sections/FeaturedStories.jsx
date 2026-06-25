import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './FeaturedStories.css';

const stories = [
  {
    id: 1,
    category: 'Weddings',
    title: 'A Tuscan Romance',
    description: 'Amidst the rolling hills of Tuscany, Elena and Marco celebrated their love in a centuries-old villa. A story of timeless elegance and passionate vows.',
    imgLarge: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop',
    imgSmall: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 2,
    category: 'Couple Sessions',
    title: 'Parisian Nights',
    description: 'Wandering through the illuminated streets of Paris, capturing the cinematic essence of a midnight stroll by the Seine.',
    imgLarge: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
    imgSmall: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop'
  }
];

function StoryItem({ story }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yLarge = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const ySmall = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);

  return (
    <div className="story-item" ref={ref}>
      <div className="story-grid">
        <div className="story-images">
          <div className="story-image-large">
            <motion.img 
              src={story.imgLarge} 
              alt={story.title} 
              style={{ y: yLarge }}
            />
          </div>
          <div className="story-image-small">
            <motion.img 
              src={story.imgSmall} 
              alt={`${story.title} detail`} 
              style={{ y: ySmall }}
            />
          </div>
        </div>

        <motion.div 
          className="story-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="story-category">{story.category}</span>
          <h3 className="story-title">{story.title}</h3>
          <p className="story-description">{story.description}</p>
          <a href="#" className="story-btn">Read Story</a>
        </motion.div>
      </div>
    </div>
  );
}

export default function FeaturedStories() {
  return (
    <section className="stories-section" id="stories">
      <div className="container">
        <div className="stories-header">
          <span className="portfolio-subtitle">Editorials</span>
          <h2 className="heading-lg">Featured Stories</h2>
        </div>

        <div className="stories-list">
          {stories.map((story, index) => (
            <StoryItem key={story.id} story={story} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
