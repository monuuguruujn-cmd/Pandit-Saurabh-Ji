import { Link } from 'react-router-dom';
import { SEO } from '../seo/SEO';

export default function NotFound() {
  return (
    <main className="not-found">
      <SEO title="पृष्ठ नहीं मिला | पंडित सौरभ जी" description="Requested page could not be found." path="/404" />
      <span>404</span>
      <h1>यह पृष्ठ उपलब्ध नहीं है</h1>
      <Link className="primary-button" to="/">मुख्य पृष्ठ पर जाएं</Link>
    </main>
  );
}
