import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './ClientExperience.css';

const stats = [
  { id: 1, value: 500, label: 'Happy Clients' },
  { id: 2, value: 120, label: 'Events Covered' },
  { id: 3, value: 10, label: 'Years Experience' },
  { id: 4, value: 20, label: 'Countries Traveled' }
];

function Counter({ from, to, duration = 2 }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime;
      let animationFrame;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * (to - from) + from));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        }
      };

      animationFrame = requestAnimationFrame(step);

      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function ClientExperience() {
  return (
    <section className="experience-section">
      <div className="container">
        <div className="experience-grid">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.id}
              className="stat-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
            >
              <div className="stat-number-wrapper">
                <div className="stat-number">
                  <Counter from={0} to={stat.value} />
                </div>
                <span className="stat-plus">+</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
