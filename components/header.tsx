"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? "header-scrolled" : ""}`}>
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background-color: transparent;
          padding: 1rem 0;
          transition: var(--transition);
        }

        .header-scrolled {
          background-color: var(--white);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 0.5rem 0;
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-dark);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-weight: 500;
          position: relative;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--secondary-color);
          transition: var(--transition);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.5rem;
        }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 250px;
          background-color: var(--white);
          padding: 2rem;
          box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
          transform: translateX(100%);
          transition: transform 0.3s ease;
          z-index: 1001;
        }

        .mobile-menu.open {
          transform: translateX(0);
        }

        .mobile-menu-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 3rem;
        }

        @media (max-width: 768px) {
          .nav {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .mobile-menu {
            display: block;
          }
        }
      `}</style>

      <div className="container header-container">
        <Link href="/" className="logo">
          <Image
            src="/conttabily_symbol.svg"
            alt="Conttabily Logo"
            width={40}
            height={40}
          />
          <span>Conttabily</span>
        </Link>

        <nav className="nav">
          <Link href="#servicos" className="nav-link">
            Serviços
          </Link>
          <Link href="#sobre" className="nav-link">
            Sobre Nós
          </Link>
          <Link href="#depoimentos" className="nav-link">
            Depoimentos
          </Link>
          <Link href="#contato" className="nav-link">
            Contato
          </Link>
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Abrir menu"
        >
          ☰
        </button>
      </div>

      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
        <button
          className="mobile-menu-close"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Fechar menu"
        >
          ✕
        </button>
        <nav className="mobile-nav">
          <Link href="#servicos" onClick={() => setMobileMenuOpen(false)}>
            Serviços
          </Link>
          <Link href="#sobre" onClick={() => setMobileMenuOpen(false)}>
            Sobre Nós
          </Link>
          <Link href="#depoimentos" onClick={() => setMobileMenuOpen(false)}>
            Depoimentos
          </Link>
          <Link href="#contato" onClick={() => setMobileMenuOpen(false)}>
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
}
