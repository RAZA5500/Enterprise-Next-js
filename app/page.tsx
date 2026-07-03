"use client";
import Image from 'next/image';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}>
        {/* Background Image */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: -2
        }}>
          <Image 
            src="/hero-bg.png" 
            alt="Premium Pants Wholesale" 
            fill 
            style={{ objectFit: 'cover', objectPosition: 'center' }} 
            priority
          />
        </div>
        
        {/* Dark Overlay */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(90deg, rgba(11,26,48,0.95) 0%, rgba(11,26,48,0.7) 50%, rgba(11,26,48,0.4) 100%)',
          zIndex: -1
        }} />

        <div className="container fade-in" style={{ zIndex: 1, color: 'var(--text-light)' }}>
          <div style={{ maxWidth: '650px' }}>
            <span style={{ 
              display: 'inline-block', 
              padding: '0.5rem 1rem', 
              background: 'rgba(212, 175, 55, 0.2)', 
              color: 'var(--secondary-color)', 
              borderRadius: '50px',
              fontWeight: 600,
              marginBottom: '1.5rem',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              backdropFilter: 'blur(8px)'
            }}>
              Premium B2B Supply
            </span>
            <h1 className="hero-title" style={{ color: '#fff' }}>
              Elevate Your <span className="text-gradient-gold">Inventory</span>
            </h1>
            <p className="hero-desc" style={{ marginBottom: '2.5rem', opacity: 0.9, lineHeight: 1.8 }}>
              Al Hadi Enterprises is your trusted partner for high-quality wholesale pants and trousers. We supply premium garments designed for durability, style, and comfort.
            </p>
            <div className="hero-buttons">
              <a href="#products" className="btn-primary" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', borderColor: 'var(--secondary-color)' }}>
                View Collection
              </a>
              <a href="#contact" className="btn-secondary" style={{ color: '#fff', borderColor: '#fff' }}>
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding" style={{ position: 'relative', background: 'var(--background-alt)', overflow: 'hidden' }}>
        <div className="blob" style={{ top: '-10%', left: '-5%', width: '300px', height: '300px', background: 'rgba(59, 130, 246, 0.3)' }} />
        <div className="blob" style={{ bottom: '-10%', right: '-5%', width: '400px', height: '400px', background: 'rgba(212, 175, 55, 0.15)' }} />
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="about-grid" style={{ alignItems: 'center' }}>
            <div className="fade-in delay-1">
              <h2 className="section-title text-gradient" style={{ textAlign: 'left' }}>About Al Hadi Enterprises</h2>
              <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: '#4b5563' }}>
                Recently established with a vision to revolutionize the B2B clothing supply chain, Al Hadi Enterprises specializes in the wholesale distribution of premium pants.
              </p>
              <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: '#4b5563' }}>
                We understand that your retail success depends on the quality of your inventory. That is why we source and supply only the finest fabrics, ensuring exceptional stitching, modern fits, and lasting durability.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h4 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>100%</h4>
                  <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Quality Assurance</p>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h4 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>B2B</h4>
                  <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Wholesale Focus</p>
                </div>
              </div>
            </div>
            <div className="fade-in delay-2 image-glow about-image-wrapper">
               <Image 
                 src="/about-me.png" 
                 alt="Founder of Al Hadi Enterprises" 
                 fill 
                 style={{ objectFit: 'cover', objectPosition: 'center' }} 
               />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="section-padding">
        <div className="container">
          <h2 className="section-title fade-in">Our Product Categories</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '4rem' }}>
            {[
              { title: 'Premium Denim', desc: 'Durable, stylish jeans in various fits and washes.' },
              { title: 'Cotton Trousers', desc: 'Breathable, high-quality cotton pants for everyday wear.' },
              { title: 'Formal Wear', desc: 'Sleek, tailored pants perfect for professional environments.' }
            ].map((product, index) => (
              <div key={index} className={`glass-panel fade-in delay-${index + 1}`} style={{ 
                padding: '3rem 2rem', 
                textAlign: 'center',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  width: '80px', height: '80px', borderRadius: '50%', 
                  background: 'rgba(11,26,48,0.05)', 
                  margin: '0 auto 1.5rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--secondary-color)', fontSize: '2rem'
                }}>
                  ✦
                </div>
                <h3 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>{product.title}</h3>
                <p style={{ color: '#6b7280' }}>{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="section-padding" style={{ background: 'var(--primary-color)', color: 'var(--text-light)', textAlign: 'center' }}>
        <div className="container fade-in">
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Ready to Stock the Best?</h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem', opacity: 0.9 }}>
            Partner with Al Hadi Enterprises for reliable supply, competitive wholesale pricing, and unmatched quality.
          </p>
          
          <div className="contact-box">
            <h3 style={{ marginBottom: '2rem', color: 'var(--secondary-color)' }}>Wholesale Inquiry</h3>
            <form style={{ display: 'grid', gap: '1.5rem' }}>
              <div className="contact-form-grid">
                <input type="text" placeholder="Your Name / Business Name" className="input-premium" />
                <input type="email" placeholder="Email Address" className="input-premium" />
              </div>
              <input type="text" placeholder="Phone Number" className="input-premium" />
              <textarea placeholder="Tell us about your requirements (e.g., quantities, fabric types)..." rows={4} className="input-premium" style={{ resize: 'vertical' }}></textarea>
              <button type="button" className="btn-primary" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', borderColor: 'var(--secondary-color)', marginTop: '1rem', width: '100%' }}>
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
