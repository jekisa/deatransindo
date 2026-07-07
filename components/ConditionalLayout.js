'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollArrows from '@/components/ScrollArrows';
import WhatsAppChat from '@/components/WhatsAppChat';

export default function ConditionalLayout({ children }) {
  const pathname = usePathname();

  // Hide navbar, footer, etc. on admin routes
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <main>{children}</main>
      {!isAdminRoute && (
        <>
          <Footer />
          <ScrollArrows />
          <WhatsAppChat />
        </>
      )}
    </>
  );
}
