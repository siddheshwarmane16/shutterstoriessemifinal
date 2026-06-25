import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    text: "James didn't just take photos; he captured the very soul of our wedding day. Every image feels like a scene from a romantic film.",
    author: "Elena & Marco",
    role: "Tuscany Wedding",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
  },
  {
    id: 2,
    text: "His editorial approach completely elevated our fashion campaign. The composition, the lighting, the mood—absolute perfection.",
    author: "Sophia Laurent",
    role: "Fashion Designer",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop"
  },
  {
    id: 3,
    text: "Looking at our photos brings tears to my eyes. He caught the fleeting moments we didn't even know were happening.",
    author: "David & Sarah",
    role: "Paris Engagement",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 4,
    text: "An absolute master of his craft. The way he uses natural light is nothing short of magical. A true visionary.",
    author: "Isabella Rossi",
    role: "Amalfi Destination",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"
  }
];

// Duplicate for infinite scroll effect
const extendedTestimonials = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        
        <div className="testimonials-header">
          <span className="portfolio-subtitle">Kind Words</span>
          <h2 className="heading-lg">Client Stories</h2>
        </div>

        <div className="carousel-container">
          <motion.div 
            className="carousel-track"
            animate={{
              x: ["0%", "-50%"]
            }}
            transition={{
              ease: "linear",
              duration: 20,
              repeat: Infinity
            }}
          >
            {extendedTestimonials.map((testimonial, index) => (
              <div className="testimonial-card" key={`${testimonial.id}-${index}`}>
                <Quote size={40} className="quote-icon" />
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.img} alt={testimonial.author} className="author-image" />
                  <div className="author-info">
                    <h4>{testimonial.author}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
