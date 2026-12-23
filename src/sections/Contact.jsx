
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Navigation,
} from 'lucide-react';

import { business } from '../data/business';
import { createWhatsAppLink } from '../utils/whatsapp';

function Contact() {
  const mapLink =
    'https://www.google.com/maps/search/?api=1&query=99+Harare+Street+Harare+Zimbabwe';

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            We're here to <span>help.</span>
          </h2>

          <p>
            Have a question about our products?
            Get in touch with our team. We'd be happy to help.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-details">

            <div className="contact-card">
              <div className="contact-icon">
                <Phone />
              </div>

              <div>
                <span>Call Us</span>
                <a href={`tel:${business.phone.replace(/\s/g, '')}`}>
                  {business.phone}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon whatsapp-icon">
                <MessageCircle />
              </div>

              <div>
                <span>WhatsApp</span>
                <a
                  href={createWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat with our team
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <MapPin />
              </div>

              <div>
                <span>Visit Our Store</span>
                <p>{business.address}</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Clock />
              </div>

              <div>
                <span>Opening Hours</span>
                <p>Monday – Saturday</p>
                <p>{business.openingHours.label}</p>
              </div>
            </div>

          </div>

          <div className="contact-map">
            <div className="map-content">
              <div className="map-icon">
                <MapPin size={30} />
              </div>

              <h3>Find Ruwilliams Hardware</h3>

              <p>{business.address}</p>

              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="map-button"
              >
                <Navigation size={17} />
                Get Directions
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

        </div>

        <div className="contact-banner">
          <div>
            <h3>Need hardware supplies?</h3>
            <p>Talk to our team today.</p>
          </div>

          <a
            href={createWhatsAppLink(
              'Hello Ruwilliams Hardware, I would like to enquire about your products.'
            )}
            target="_blank"
            rel="noreferrer"
            className="contact-banner-button"
          >
            <MessageCircle size={19} />
            Contact Us on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;