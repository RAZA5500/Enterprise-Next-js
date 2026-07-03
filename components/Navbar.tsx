"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link href="/" className="logo-link" onClick={closeMenu}>
          <div className="logo-img-wrapper">
            <Image src="/logo.png" alt="Al Hadi Enterprises Logo" fill sizes="50px" style={{ objectFit: 'contain' }} />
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
          <Link href="#about" onClick={closeMenu}>About Us</Link>
          <Link href="#products" onClick={closeMenu}>Products</Link>
          <Link href="#contact" className="btn-primary nav-btn" onClick={closeMenu}>
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
