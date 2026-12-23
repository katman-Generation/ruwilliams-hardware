
import { useState } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  Wrench,
} from 'lucide-react';

import { business } from '../data/business';
import { createWhatsAppLink } from '../utils/whatsapp';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Products', href: '#products' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="navbar">
      <div className="nav-container">

        <a href="#home" className="brand">
          <div className="brand-icon">
            <Wrench size={25} />
          </div>

          <div className="brand-text">
            <strong>RUWILLIAMS</strong>
            <span>HARDWARE</span>
          </div>
        </a>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={createWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-whatsapp"
        >
          <MessageCircle size={18} />
          WhatsApp Us
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;