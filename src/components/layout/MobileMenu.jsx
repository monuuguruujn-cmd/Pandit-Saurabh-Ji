import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { services } from '../../data/site';

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
      <button className="mobile-close" type="button" onClick={onClose} aria-label="मेन्यू बंद करें">
        <X />
      </button>
      <nav aria-label="मोबाइल नेविगेशन">
        <NavLink to="/" onClick={onClose}>होम</NavLink>
        <NavLink to="/pujas" onClick={onClose}>पूजा सेवाएं</NavLink>
        {services.slice(0, 6).map((item) => (
          <NavLink key={item.slug} to={`/${item.slug}`} onClick={onClose}>{item.name}</NavLink>
        ))}
        <NavLink to="/gallery" onClick={onClose}>गैलरी</NavLink>
        <NavLink to="/importance-of-ujjain" onClick={onClose}>उज्जैन का महत्व</NavLink>
      </nav>
      <Link className="mobile-book-link" to="/pujas" onClick={onClose}>पूजा सेवाएं देखें</Link>
    </div>
  );
}
