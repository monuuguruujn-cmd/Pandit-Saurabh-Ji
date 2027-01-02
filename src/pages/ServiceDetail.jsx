import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import { createWhatsAppUrl, services, site } from '../data/site';
import { SEO } from '../seo/SEO';
import serviceDescriptions from '../data/serviceDescriptions';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFound />;
  const descriptionSections = serviceDescriptions[service.slug];
  if (!descriptionSections) {
    throw new Error(`Missing service description for "${service.slug}"`);
  }
  const whatsappUrl = createWhatsAppUrl(
    `नमस्ते, मुझे ${service.name} के बारे में जानकारी और उपलब्ध तिथि जाननी है।`,
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.name} - Ujjain`,
    description: service.short,
    url: `${site.url}/${service.slug}`,
    areaServed: { '@type': 'City', name: 'Ujjain, Madhya Pradesh, India' },
  };

  return (
    <main className="inner-page">
      <SEO title={`${service.name} उज्जैन | ${service.enName} - पंडित सौरभ जी`} description={`${service.short} उज्जैन में तिथि, विधि, तैयारी और बुकिंग प्रक्रिया की जानकारी प्राप्त करें।`} path={`/${service.slug}`} image={service.image} schema={schema} />
      <section className="detail-hero">
        <div className="detail-copy">
          <Link className="back-link" to="/pujas"><ArrowLeft size={16} /> सभी सेवाएं</Link>
          <p className="eyebrow">उज्जैन · वैदिक अनुष्ठान</p>
          <h1>{service.name}</h1>
          <p>{service.short}</p>
          <div className="detail-actions">
            <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp पर पूछें</a>
            <a className="text-button" href={`tel:${site.phone}`}><Phone size={17} /> फोन करें</a>
          </div>
        </div>
        <div className="detail-image"><img src={service.image} alt={service.name} width="800" height="900" /></div>
      </section>
      <section className="detail-content section-shell">
        <article>
          <p className="eyebrow">सेवा विवरण</p>
          <h2>{service.name} की जानकारी</h2>
          {descriptionSections.map(({ heading, text }) => (
            <section key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </section>
          ))}
          <h3>बुकिंग से पहले</h3>
          <ul>
            <li>नाम और गोत्र जैसी संकल्प संबंधी जानकारी साझा करें।</li>
            <li>कुंडली आधारित सेवा के लिए जन्म तिथि, समय और स्थान का विवरण दें।</li>
            <li>अपनी उपलब्ध तिथि और यजमान की संख्या बताएं।</li>
          </ul>
          <h3>परामर्श की प्रक्रिया</h3>
          <p>WhatsApp या फोन से अपनी आवश्यकता बताएं। पंडित जी उपलब्धता, अपेक्षित तैयारी और आगे की प्रक्रिया की पुष्टि करेंगे। कोई काल्पनिक दावा या सुनिश्चित परिणाम नहीं दिया जाता।</p>
        </article>
        <aside className="booking-card">
          <span className="booking-mark">ॐ</span>
          <h2>पूजा की जानकारी लें</h2>
          <p>तिथि, विधि और आवश्यक तैयारी की पुष्टि के लिए सीधे संपर्क करें।</p>
          <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp संपर्क</a>
          <a className="booking-phone" href={`tel:${site.phone}`}><Phone size={16} /> {site.phoneDisplay}</a>
        </aside>
      </section>
    </main>
  );
}
