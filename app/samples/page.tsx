"use client";
import Image from 'next/image';
import Link from 'next/link';

export default function Samples() {
  // Using high-quality Unsplash URLs as placeholders.
  // We encourage the user to replace these with their own images in the public/samples folder.
  const sampleImages = [
    {
      src: "/samples/sample1.jpg",
      title: "Sample 1: Denim Fabric",
      desc: "Detailed view of the denim texture."
    },
    {
      src: "/samples/sample2.jpg",
      title: "Sample 2: Multiple Shades",
      desc: "Different shades of premium denim."
    },
    {
      src: "/samples/sample3.jpg",
      title: "Sample 3: Striped Design",
      desc: "Striped denim fabric variant."
    },
    {
      src: "/samples/sample4.jpg",
      title: "Sample 4: Dark Stripes",
      desc: "Dark blue striped denim texture."
    },
    {
      src: "/samples/sample5.jpg",
      title: "Sample 5: Fabric Stacks",
      desc: "Various weights and washes."
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background-alt)', paddingBottom: '4rem' }}>
      {/* Page Header */}
      <div style={{
        background: 'var(--primary-color)',
        padding: '6rem 0 4rem',
        textAlign: 'center',
        color: '#fff',
        borderBottom: '4px solid var(--secondary-color)'
      }}>
        <div className="container">
          <h1 className="hero-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Fabric <span className="text-gradient-gold">Samples</span>
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
            Browse our premium selection of raw materials exclusively for pants. High-quality denim fabrics ready for your next production run.
          </p>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="container" style={{ marginTop: '4rem' }}>
        <div className="gallery-grid">
          {sampleImages.map((img, idx) => (
            <div key={idx} className={`glass-panel fade-in delay-${(idx % 3) + 1}`} style={{ 
              overflow: 'hidden', 
              borderRadius: '16px',
              transition: 'transform 0.4s ease, box-shadow 0.4s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(212, 175, 55, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(11, 26, 48, 0.1)';
            }}>
              <div style={{ position: 'relative', height: '280px', width: '100%' }}>
                <img 
                  src={img.src} 
                  alt={img.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontSize: '1.3rem' }}>{img.title}</h3>
                <p style={{ color: '#4b5563', fontSize: '0.95rem' }}>{img.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <Link href="/#contact" className="btn-primary" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', borderColor: 'var(--secondary-color)', fontSize: '1.1rem', padding: '1rem 3rem' }}>
            Request Custom Samples
          </Link>
        </div>
      </div>
    </div>
  );
}
