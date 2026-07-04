"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname === '/samples') {
      setActiveSection('samples');
      return;
    }

    const sections = ['about', 'specifications', 'contact'];

    const handleSectionDetection = () => {
      if (window.scrollY < 300) {
        setActiveSection('home');
        return;
      }

      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is above the middle of the screen, it's the active one
          if (rect.top <= 150) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleSectionDetection();
    window.addEventListener('scroll', handleSectionDetection, { passive: true });
    return () => window.removeEventListener('scroll', handleSectionDetection);
  }, [pathname]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const getHref = (hash: string) => pathname === '/' ? hash : `/${hash}`;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', hash);
      }
    }
    closeMenu();
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link href="/" className={`logo-link ${activeSection === 'home' && pathname === '/' ? 'active-logo' : ''}`} onClick={(e) => {
          if (pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.pushState(null, '', '/');
          }
          closeMenu();
        }}>
          <div className="logo-img-wrapper">
            <Image src="/logo.svg" alt="Al Hadi Enterprises Logo" fill sizes="50px" style={{ objectFit: 'contain' }} />
          </div>
          <span className="logo-text">
            Al Hadi Enterprises
          </span>
        </Link>
        
        {/* Hamburger Icon */}
        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link href={getHref('#about')} className={`nav-item ${activeSection === 'about' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#about')}>About Us</Link>
          <Link href={getHref('#specifications')} className={`nav-item ${activeSection === 'specifications' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, '#specifications')}>Products</Link>
          <Link href="/samples" className={`nav-item ${activeSection === 'samples' ? 'active-link' : ''}`} onClick={closeMenu}>Sample Images</Link>
          <Link href={getHref('#contact')} className="btn-primary nav-btn" onClick={(e) => handleNavClick(e, '#contact')}>
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
