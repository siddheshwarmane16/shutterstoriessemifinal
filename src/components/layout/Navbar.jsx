import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import './Navbar.css';

const leftLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Portfolio', href: '#portfolio' },
];

const rightLinks = [
  { name: 'Investment', href: '#services' },
  { name: 'Clients', href: '#clients' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  return (
    <nav className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        
        <div className={`nav-left ${isOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            {leftLinks.map((link, index) => (
              <motion.li 
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <a href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="logo">
          shutter stories
        </div>
        
        <div className={`nav-right ${isOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            {rightLinks.map((link, index) => (
              <motion.li 
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 3), duration: 0.5 }}
              >
                <a href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
}
