import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';

export const metadata: Metadata = {
  title: 'Al Hadi Enterprises - Premium Denim Fabrics & Raw Materials',
  description: 'Al Hadi Enterprises specializes in premium denim fabrics, fresh & stock lots, sourced from Pakistan’s top mills. Quality. Consistency. Trusted Supply.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar />

        <main style={{ paddingTop: '80px', minHeight: '100vh' }}>
          {children}
        </main>

        <footer style={{
          background: 'var(--primary-color)',
          color: 'var(--text-light)',
          padding: '4rem 0 2rem',
          marginTop: '4rem'
        }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ marginBottom: '1rem', color: 'var(--secondary-color)' }}>Al Hadi Enterprises</h3>
              <p style={{ opacity: 0.8, maxWidth: '300px' }}>
                Premium wholesale supplier of high-quality pants, providing reliable B2B solutions for your business.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Quick Links</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><Link href="#about" style={{ opacity: 0.8 }}>About Us</Link></li>
                <li><Link href="#products" style={{ opacity: 0.8 }}>Our Products</Link></li>
                <li><Link href="#contact" style={{ opacity: 0.8 }}>Contact Information</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Contact</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', opacity: 0.8 }}>
                <li>Wholesale Inquiries</li>
                <li>Email: info@alhadienterprises.com</li>
                <li>Phone: (Available upon request)</li>
              </ul>
            </div>
          </div>
          <div className="container" style={{ textAlign: 'center', opacity: 0.6, paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <p>&copy; {new Date().getFullYear()} Al Hadi Enterprises. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
