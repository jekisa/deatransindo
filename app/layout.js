// app/layout.js
import { Poppins } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import { AuthProvider } from '@/contexts/AuthContext';
import ConditionalLayout from '@/components/ConditionalLayout';
import StructuredData from '@/components/StructuredData';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://deatransindo.com'),
  title: {
    default: 'Deatransindo - Professional Freight Forwarding & Logistics Services',
    template: '%s | Deatransindo',
  },
  description:
    'Expert freight forwarding services for sea, air, and land cargo. Professional customs clearance, warehousing, and supply chain management solutions in Indonesia.',
  keywords: [
    'freight forwarding',
    'logistics services',
    'sea freight',
    'air freight',
    'land freight',
    'cargo shipping',
    'customs clearance',
    'warehousing',
    'supply chain management',
    'Indonesia logistics',
    'international shipping',
    'import export services',
  ],
  authors: [{ name: 'Deatransindo' }],
  creator: 'Deatransindo',
  publisher: 'Deatransindo',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Deatransindo - Professional Freight Forwarding & Logistics Services',
    description:
      'Expert freight forwarding services for sea, air, and land cargo. Professional customs clearance, warehousing, and supply chain management solutions.',
    url: 'https://deatransindo.com',
    siteName: 'Deatransindo',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Deatransindo Freight Forwarding Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deatransindo - Professional Freight Forwarding & Logistics Services',
    description:
      'Expert freight forwarding services for sea, air, and land cargo. Professional customs clearance and supply chain solutions.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <link rel="canonical" href="https://deatransindo.com" />
        <meta name="theme-color" content="#00BCD4" />
        <StructuredData />
      </head>
      <body>
        <Providers>
          <AuthProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
