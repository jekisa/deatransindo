export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Deatransindo',
    alternateName: 'Dea Trans Solusindo',
    url: 'https://deatransindo.com',
    logo: 'https://deatransindo.com/images/logo.png',
    description:
      'Professional freight forwarding and logistics services company providing sea freight, air freight, land freight, customs clearance, and warehousing solutions.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ruko Modern Business Park No. 12, Cipondoh',
      addressLocality: 'Tangerang',
      addressRegion: 'Banten',
      addressCountry: 'ID',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-818-828-388',
      contactType: 'Customer Service',
      areaServed: 'ID',
      availableLanguage: ['English', 'Indonesian'],
    },
    sameAs: [
      // Add your social media URLs here
      // 'https://www.facebook.com/deatransindo',
      // 'https://www.linkedin.com/company/deatransindo',
      // 'https://www.instagram.com/deatransindo',
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Freight Forwarding',
    provider: {
      '@type': 'Organization',
      name: 'Deatransindo',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Indonesia',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Freight Forwarding Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sea Freight',
            description:
              'Cost-effective maritime shipping solutions for large volume cargo worldwide.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Air Freight',
            description:
              'Fast and reliable air cargo services for time-sensitive shipments.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Land Freight',
            description:
              'Efficient ground transportation for domestic and regional distribution.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Customs Clearance',
            description:
              'Professional customs brokerage and documentation services.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Warehousing',
            description:
              'Modern warehouse facilities with integrated inventory management.',
          },
        },
      ],
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://deatransindo.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: 'https://deatransindo.com/services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'About',
        item: 'https://deatransindo.com/about',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Contact',
        item: 'https://deatransindo.com/contact',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
