import { motion } from 'framer-motion';
import './ContactFooter.css';

export default function ContactFooter() {
  return (
    <footer className="contact-section" id="contact">
      <div className="container">
        
        <div className="contact-container">
          <div className="contact-content">
            <motion.h2 
              className="contact-title"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span>LET'S CREATE</span>
              <span className="italic">SOMETHING</span>
              <span>BEAUTIFUL</span>
            </motion.h2>
            <motion.p 
              className="contact-description"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Available for weddings, editorials, and destination sessions worldwide. Fill out the form below to inquire about dates and rates.
            </motion.p>
          </div>

          <motion.div 
            className="contact-form"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" className="form-input" placeholder=" " required />
                <label className="form-label">Name</label>
              </div>
              <div className="form-group">
                <input type="email" className="form-input" placeholder=" " required />
                <label className="form-label">Email</label>
              </div>
              <div className="form-group">
                <input type="tel" className="form-input" placeholder=" " />
                <label className="form-label">Phone</label>
              </div>
              <div className="form-group">
                <input type="date" className="form-input" placeholder=" " style={{ colorScheme: 'dark' }} />
                <label className="form-label" style={{ top: '-10px', fontSize: '0.65rem' }}>Event Date</label>
              </div>
              <div className="form-group">
                <textarea className="form-input" placeholder=" " required></textarea>
                <label className="form-label">Message</label>
              </div>
              <button type="submit" className="submit-btn">Send Inquiry</button>
            </form>
          </motion.div>
        </div>

        <div className="footer">
          <div className="footer-logo">
            J.<span>ANDERSON</span>
          </div>
          
          <div className="footer-socials">
            <a href="#" className="footer-social-link">Instagram</a>
            <a href="#" className="footer-social-link">Facebook</a>
            <a href="#" className="footer-social-link">Pinterest</a>
            <a href="#" className="footer-social-link">Behance</a>
          </div>

          <div className="footer-copy">
            &copy; {new Date().getFullYear()} James Anderson. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
