import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Phone } from 'lucide-react';
import { createWhatsAppUrl, site } from '../../data/site';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`site-header antialiased ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <Link className="brand" to="/" aria-label={`${site.name} - होम`}>
            <span className="brand-mark" aria-hidden="true">ॐ</span>
            <span><strong>{site.name}</strong><small>वैदिक पूजा · उज्जैन</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="मुख्य नेविगेशन">
            <NavLink to="/">होम</NavLink>
            <NavLink to="/pujas">पूजा सेवाएं</NavLink>
            <NavLink to="/gallery">गैलरी</NavLink>
            <NavLink to="/importance-of-ujjain">उज्जैन</NavLink>
          </nav>
          <div className="header-actions">
            <a className="icon-link" href={`tel:${site.phone}`} aria-label={`${site.phoneDisplay} पर फोन करें`}><Phone size={17} /></a>
            <a className="book-link" href={createWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp बुकिंग <ArrowUpRight size={16} /></a>
            <button className="menu-button" type="button" onClick={() => setOpen(true)} aria-label="मेन्यू खोलें" aria-expanded={open}>
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
