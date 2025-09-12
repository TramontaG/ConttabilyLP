"use client";

import Image from "next/image";

export default function About() {
  return (
    <section id="sobre" className="about section">
      <style jsx>{`
        .about {
          background-color: var(--gray-100);
        }

        .about-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-image-container {
          position: relative;
          height: 500px;
          border-radius: var(--border-radius);
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .about-content h2 {
          margin-bottom: 1.5rem;
        }

        .about-text {
          margin-bottom: 2rem;
          color: var(--gray-700);
        }

        .about-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .feature-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 40px;
          height: 40px;
          background-color: var(--accent-light);
          color: var(--primary-dark);
          border-radius: 50%;
        }

        .feature-text {
          font-weight: 500;
        }

        @media (max-width: 992px) {
          .about-container {
            grid-template-columns: 1fr;
          }

          .about-image-container {
            height: 400px;
            margin-bottom: 2rem;
          }
        }

        @media (max-width: 768px) {
          .about-features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container about-container">
        <div className="about-image-container">
          <Image
            src="/conttabily.png"
            alt="Equipe de contabilidade"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="about-content">
          <h2>Sobre a Conttabily</h2>
          <p className="about-text">
            A Conttabily oferece soluções contábeis e tributárias de excelência
            com foco na reforma tributária para pequenas empresas em todo o
            Brasil. Nossa missão é simplificar a gestão fiscal dos nossos
            clientes, permitindo que eles foquem no crescimento de seus
            negócios.
          </p>
          <p className="about-text">
            Nossa equipe é formada por profissionais altamente qualificados e
            atualizados com as constantes mudanças na legislação tributária
            brasileira, garantindo um serviço de consultoria preciso e
            confiável.
          </p>

          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <span className="feature-text">Atendimento personalizado</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <span className="feature-text">Equipe especializada</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <span className="feature-text">Soluções tecnológicas</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <span className="feature-text">Economia tributária</span>
            </div>
          </div>

          <a href="#contato" className="btn btn-primary">
            Conheça Nossa Equipe
          </a>
        </div>
      </div>
    </section>
  );
}
