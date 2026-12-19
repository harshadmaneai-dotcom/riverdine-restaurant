import type { Metadata, Viewport } from 'next';
import { postalAddress } from './location';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  interactiveWidget: 'resizes-content',
};

export const metadata: Metadata = {
  title: 'RiverDine | Restaurant & Banquet, Nashik',
  description: 'Indian dining and banquet enquiries at RiverDine in Savarkar Nagar, Nashik, near Nandawan Lawns off Gangapur Road. Call to check today’s timings and availability.',
  openGraph: { title: 'RiverDine | Nashik', description: 'A table for dinner. A space for your celebration.', type: 'website' },
};

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'RiverDine Restaurant & Banquet',
  telephone: '+91 99232 73444',
  servesCuisine: ['Indian', 'Continental', 'Asian'],
  sameAs: ['https://www.instagram.com/riverdine.restaurant/?hl=en'],
  address: postalAddress,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, '\\u003c') }} /></body></html>;
}
