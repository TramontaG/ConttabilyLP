"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <style jsx>{`
        .hero {
          position: relative;
          height: 100vh;
          min-height: 600px;
          display: flex;
          align-items: center;
          background-color: var(--gray-100);
          overflow: hidden;
        }

        .hero::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(30, 58, 138, 0.1) 0%,
            rgba(234, 88, 12, 0.05) 100%
          );
          z-index: 1;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: center;
        }

        .hero-content {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .hero-title {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: var(--gray-900);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          color: var(--gray-700);
        }

        .hero-image-container {
          position: relative;
          height: 400px;
          animation: fadeIn 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .hero-shape {
          position: absolute;
          bottom: -50px;
          right: -50px;
          width: 300px;
          height: 300px;
          background-color: var(--accent-light);
          opacity: 0.1;
          border-radius: 50%;
          z-index: -1;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-image-container {
            grid-row: 1;
            margin: 0 auto;
            max-width: 400px;
          }

          .hero-title {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .hero {
            min-height: 500px;
            height: auto;
            padding: 120px 0 60px;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-image-container {
            height: 300px;
          }
        }
      `}</style>

      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Consultoria Contábil atualizada com a reforma tributária
          </h1>
          <p className="hero-subtitle">
            Simplificamos a gestão tributária do seu negócio para que você possa
            focar no que realmente importa: crescer e prosperar.
          </p>
          <a href="#contato" className="btn btn-primary">
            Agende uma Consulta Gratuita
          </a>
        </div>
        <div className="hero-image-container">
          <div className="hero-shape"></div>
          <Image
            src="/conttabily.png"
            alt="Consultoria contábil para pequenas empresas"
            fill
            style={{ objectFit: "contain" }}
            priority
          />
        </div>
      </div>
    </section>
  );
}
