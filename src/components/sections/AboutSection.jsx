import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './AboutSection.css';

export default function AboutSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // High quality Unsplash images for the collage
  const img1 = "https://images.unsplash.com/photo-1554046920-90dcac41f71a?q=80&w=1964&auto=format&fit=crop";
  const img2 = "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2069&auto=format&fit=crop";
  const img3 = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop";

  return (
    <section className="about-section" id="about" ref={containerRef}>
      <div className="container about-container">
        
        {/* Top Heading */}
        <motion.div 
          className="about-header-top"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-xl about-heading">
            <span>WHO</span>
            <span className="outline-text">AM</span>
            <span>I?</span>
          </h2>
        </motion.div>

        {/* 3 Overlapping Circular Images with Elegant Tags */}
        <div className="about-collage">
          <motion.img 
            src={img1} 
            alt="Portrait 1" 
            className="circle-img img-1"
            style={{ y: y1 }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          <motion.div 
            className="elegant-tag tag-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{ y: y1 }}
          >
            Professional Photographer
          </motion.div>

          <motion.img 
            src={img2} 
            alt="Portrait 2" 
            className="circle-img img-2"
            style={{ y: y2 }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          />
          <motion.div 
            className="elegant-tag tag-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.8 }}
            style={{ y: y2 }}
          >
            Wedding Specialist
          </motion.div>

          <motion.img 
            src={img3} 
            alt="Portrait 3" 
            className="circle-img img-3"
            style={{ y: y3 }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          />
          <motion.div 
            className="elegant-tag tag-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.8 }}
            style={{ y: y3 }}
          >
            Travel Storyteller
          </motion.div>
        </div>

      </div>
    </section>
  );
}
