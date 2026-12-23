
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Truck,
  BadgeCheck,
} from 'lucide-react';

import { createWhatsAppLink } from '../utils/whatsapp';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            YOUR ONE STOP HARDWARE SOLUTION
          </div>

          <h1>
            Everything You Need
            <span> To Build Better.</span>
          </h1>

          <p className="hero-description">
            From everyday hardware essentials to specialised
            building materials, electrical supplies and solar
            solutions, Ruwilliams Hardware is your trusted
            partner for every project.
          </p>

          <div className="hero-actions">
            <a href="#products" className="btn-primary">
              Explore Products
              <ArrowRight size={19} />
            </a>

            <a
              href={createWhatsAppLink(
                'Hello Ruwilliams Hardware, I would like to enquire about your products.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={19} />
              Chat With Us
            </a>
          </div>

          <div className="hero-benefits">
            <div className="benefit">
              <ShieldCheck size={21} />
              <span>Quality Products</span>
            </div>

            <div className="benefit">
              <BadgeCheck size={21} />
              <span>Affordable Solutions</span>
            </div>

            <div className="benefit">
              <Truck size={21} />
              <span>Product Sourcing</span>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <div className="hero-image-overlay"></div>

            <div className="hero-image-label">
              <span>BUILT ON QUALITY</span>
              <strong>Everything for your next project.</strong>
            </div>
          </div>

          <div className="hero-floating-card">
            <div className="floating-icon">
              <MessageCircle size={23} />
            </div>

            <div>
              <strong>Can't find what you need?</strong>
              <p>We'll help source it for you.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;