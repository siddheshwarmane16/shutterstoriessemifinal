import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './HeroSection.css';

export default function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 150]);

  // High quality Unsplash image for a dark, cinematic luxury feel
  const bgImg = "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop";

  return (
    <section className="hero-section" id="home" ref={containerRef}>
      
      {/* Cinematic Background */}
      <motion.div 
        className="hero-background"
        style={{ y: yBackground }}
      >
        <img src={bgImg} alt="Luxury Photography Background" />
      </motion.div>

      {/* Centered Content */}
      <motion.div
        className="hero-content"
        style={{ opacity, y: yContent }}
      >
        <motion.span
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Exclusive Wedding & Destination Photographer
        </motion.span>

        <motion.h1
          className="heading-xl hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span>Crafting</span>
          <span className="italic">Timeless</span>
          <span>Elegance</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Immersive storytelling through an editorial lens. Capturing the essence of luxury, romance, and unforgettable moments across the globe.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <a href="#portfolio" className="btn-primary">View Portfolio</a>
          <a href="#contact" className="magnetic-btn">Book Experience</a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity }}
      >
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line"></div>
      </motion.div>

    </section>
  );
}
