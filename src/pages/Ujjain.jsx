import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { site } from '../data/site';
import { SEO } from '../seo/SEO';

export default function Ujjain() {
  return (
    <main className="inner-page">
      <SEO title="उज्जैन का धार्मिक महत्व | महाकाल, मंगलनाथ और वैदिक पूजा" description="उज्जैन के महाकालेश्वर ज्योतिर्लिंग, मंगलनाथ और वैदिक परंपरा का संक्षिप्त परिचय।" path="/importance-of-ujjain" />
      <header className="page-hero ujjain-page-hero"><p className="eyebrow">अवंतिका नगरी</p><h1>उज्जैन का<br/><em>धार्मिक महत्व</em></h1></header>
      <section className="section-shell editorial">
        <article>
          <p className="eyebrow">परंपरा और स्थान</p>
          <h2>वैदिक संस्कृति का प्राचीन केंद्र</h2>
          <p>उज्जैन को प्राचीन समय से शिक्षा, खगोल ज्ञान और वैदिक परंपराओं से जुड़ी नगरी माना जाता रहा है। यहां महाकालेश्वर ज्योतिर्लिंग, मंगलनाथ और सिद्दवट जैसे स्थलों का धार्मिक महत्व स्थानीय और वैदिक परंपराओं में स्थापित है।</p>
          <p>यहां होने वाली पूजा की विधि और उपलब्धता मंदिर नियम, दिन के समय तथा व्यक्तिगत संकल्प पर निर्भर करती है। बुकिंग से पहले स्थान, सामग्री, यजमान की तैयारी और अवधि की पुष्टि करना आवश्यक है।</p>
        </article>
        <aside className="editorial-image"><img src="/images/hero.png" alt="उज्जैन के धार्मिक वातावरण की झलक" loading="lazy" width="700" height="900" /></aside>
      </section>
      <section className="section-shell related-links">
        <h2>उज्जैन में सेवा जानकारी</h2>
        <Link to="/kaal-sarp-dosh-puja">कालसर्प दोष पूजा <ArrowRight /></Link>
        <Link to="/mangal-dosh-puja">मंगल दोष / भात पूजा <ArrowRight /></Link>
        <Link to="/rudrabhishek">रुद्राभिषेक <ArrowRight /></Link>
        <Link to="/kundali-vishleshan">कुंडली विश्लेषण <ArrowRight /></Link>
      </section>
    </main>
  );
}
