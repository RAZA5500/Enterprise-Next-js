"use client";
import Image from 'next/image';
import Link from 'next/link';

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
        {/* Background Overlay */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(circle at center, rgba(11,26,48,0.85) 0%, rgba(11,26,48,0.98) 100%)',
          zIndex: -1
        }} />

        <div className="container fade-in" style={{ zIndex: 1, color: 'var(--text-light)', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span style={{ 
              display: 'inline-block', 
              padding: '0.5rem 1.5rem', 
              background: 'rgba(212, 175, 55, 0.15)', 
              color: 'var(--secondary-color)', 
              borderRadius: '50px',
              fontWeight: 600,
              marginBottom: '1.5rem',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              backdropFilter: 'blur(8px)',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontSize: '0.9rem'
            }}>
              Al Hadi Enterprises
            </span>
            <h1 className="hero-title" style={{ color: '#fff', fontSize: '3.5rem', marginBottom: '1rem' }}>
              Premium Denim Fabrics<br/>
              <span className="text-gradient-gold">Fresh & Stock Lots</span>
            </h1>
            <p className="hero-desc" style={{ marginBottom: '2.5rem', opacity: 0.9, lineHeight: 1.8, fontSize: '1.3rem' }}>
              Specializing exclusively in <strong>raw materials for pants</strong>. Directly sourced from Pakistan’s top mills to provide you with unmatched quality.
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <Link href="/samples" className="btn-primary" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', borderColor: 'var(--secondary-color)' }}>
                View Sample Images
              </Link>
              <a href="#specifications" className="btn-secondary" style={{ color: '#fff', borderColor: '#fff' }}>
                View Specifications
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding" style={{ position: 'relative', background: 'var(--background-alt)', overflow: 'hidden' }}>
        <div className="blob" style={{ top: '-10%', left: '-5%', width: '300px', height: '300px', background: 'rgba(59, 130, 246, 0.3)' }} />
        
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '900px' }}>
          <h2 className="section-title fade-in delay-1">Quality. Consistency. Trusted Supply.</h2>
          <p className="fade-in delay-2" style={{ fontSize: '1.2rem', color: '#4b5563', marginBottom: '2rem', lineHeight: 1.8 }}>
            At Al Hadi Enterprises, we are dedicated strictly to the supply of raw materials for pants. Our core focus allows us to deliver exceptional denim fabrics for manufacturers and brands seeking premium quality materials.
          </p>
          <div className="fade-in delay-3" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div className="glass-panel" style={{ padding: '2rem', minWidth: '200px' }}>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '2rem', marginBottom: '0.5rem' }}>100%</h4>
              <p style={{ fontSize: '1rem', color: '#6b7280' }}>Sourced from Top Mills</p>
            </div>
            <div className="glass-panel" style={{ padding: '2rem', minWidth: '200px' }}>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '2rem', marginBottom: '0.5rem' }}>B2B</h4>
              <p style={{ fontSize: '1rem', color: '#6b7280' }}>Wholesale Focus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section id="specifications" className="section-padding">
        <div className="container">
          <h2 className="section-title fade-in">Fabric Specifications</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '4rem' }}>
            {[
              { title: 'GSM Range', desc: 'Versatile weights ranging from 4.00 Oz to 14.5 Oz, suitable for everything from summer chinos to heavy-duty denim jeans.', icon: '⚖️' },
              { title: 'Construction', desc: 'Premium woven structures including 2x1 and 3x1 Twill for excellent durability and classic denim texture.', icon: '🧵' },
              { title: 'Compositions', desc: '100% Cotton, Cotton Stretch, Poly Stretch, Cotton Poly, and Poly Spun with Viscose. Blends tailored for comfort and flexibility.', icon: '✨' }
            ].map((spec, index) => (
              <div key={index} className={`glass-panel fade-in delay-${index + 1}`} style={{ 
                padding: '3rem 2rem', 
                textAlign: 'center',
                transition: 'transform 0.3s ease',
                cursor: 'default'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  width: '80px', height: '80px', borderRadius: '50%', 
                  background: 'rgba(11,26,48,0.05)', 
                  margin: '0 auto 1.5rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '2.5rem'
                }}>
                  {spec.icon}
                </div>
                <h3 style={{ marginBottom: '1rem', color: 'var(--primary-color)', fontSize: '1.5rem' }}>{spec.title}</h3>
                <p style={{ color: '#4b5563', lineHeight: 1.6 }}>{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="section-padding" style={{ background: 'var(--primary-color)', color: 'var(--text-light)', textAlign: 'center' }}>
        <div className="container fade-in">
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Ready to Source from the Best?</h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem', opacity: 0.9 }}>
            Partner with Al Hadi Enterprises for reliable supply of pant raw materials and denim fabrics.
          </p>
          
          <div className="contact-box">
            <h3 style={{ marginBottom: '2rem', color: 'var(--secondary-color)' }}>Wholesale Inquiry</h3>
            <form style={{ display: 'grid', gap: '1.5rem' }}>
              <div className="contact-form-grid">
                <input type="text" placeholder="Your Name / Business Name" className="input-premium" />
                <input type="email" placeholder="Email Address" className="input-premium" />
              </div>
              <input type="text" placeholder="Phone Number" className="input-premium" />
              <textarea placeholder="Tell us about your fabric requirements (e.g., quantities, GSM, composition)..." rows={4} className="input-premium" style={{ resize: 'vertical' }}></textarea>
              <button type="button" className="btn-primary" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', borderColor: 'var(--secondary-color)', marginTop: '1rem', width: '100%', fontSize: '1.2rem' }}>
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
