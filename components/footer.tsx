"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <style jsx>{`
        .footer {
          background-color: var(--gray-900);
          color: var(--gray-300);
          padding: 4rem 0 2rem;
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          color: var(--white);
        }

        .footer-about {
          max-width: 300px;
        }

        .footer-about p {
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .footer-heading {
          color: var(--white);
          margin-bottom: 1.5rem;
          font-size: 1.2rem;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-link {
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .footer-link:hover {
          color: var(--accent-light);
        }

        .footer-social {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background-color: var(--gray-800);
          border-radius: 50%;
          color: var(--white);
          transition: var(--transition);
        }

        .social-icon:hover {
          background-color: var(--secondary-color);
        }

        .footer-bottom {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid var(--gray-800);
          text-align: center;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="footer-container">
          <div className="footer-about">
            <Link href="/" className="footer-logo">
              <Image
                src="/conttabily_symbol.svg?height=40&width=40"
                alt="Conttabily Logo"
                width={40}
                height={40}
              />
              <span>Conttabily</span>
            </Link>
            <p>
              Oferecemos soluções tributárias personalizadas para empresas,
              ajudando-as a crescer e prosperar no competitivo mercado
              brasileiro.
            </p>
            <div className="footer-social">
              <a
                href="https://www.facebook.com/conttabily"
                className="social-icon"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/conttabily"
                className="social-icon"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/conttabily"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="WhatsApp">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Serviços</h3>
            <div className="footer-links">
              <Link href="#" className="footer-link">
                Contabilidade Empresarial
              </Link>
              <Link href="#" className="footer-link">
                Consultoria Tributária
              </Link>
              <Link href="#" className="footer-link">
                Gestão Financeira
              </Link>
              <Link href="#" className="footer-link">
                Compliance Fiscal
              </Link>
              <Link href="#" className="footer-link">
                Abertura de Empresas
              </Link>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Links Úteis</h3>
            <div className="footer-links">
              <Link href="#" className="footer-link">
                Sobre Nós
              </Link>
              <Link href="#" className="footer-link">
                Blog
              </Link>
              <Link href="#" className="footer-link">
                Perguntas Frequentes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
