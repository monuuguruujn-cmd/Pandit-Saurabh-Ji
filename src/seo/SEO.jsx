import { Helmet } from 'react-helmet-async';
import { site } from '../data/site';

export function SEO({ title, description, path = '/', schema, image = '/images/pandit-ji.webp' }) {
  const canonical = `${site.url}${path}`;
  return (
    <Helmet>
      <html lang="hi" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${site.url}${image}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
}

export const baseSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.nameEn,
      alternateName: ['Saurabh Pandit', 'Sourabh Pandit'],
      image: `${site.url}/images/pandit-ji.webp`,
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ujjain',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.nameEn,
      inLanguage: ['hi', 'en'],
    },
  ],
};
