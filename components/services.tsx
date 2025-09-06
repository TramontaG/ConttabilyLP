"use client"

import { Calculator, FileText, TrendingUp, Shield } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: <Calculator size={40} />,
      title: "Contabilidade Empresarial",
      description:
        "Serviços contábeis completos para pequenas empresas, incluindo lançamentos, conciliações e demonstrações financeiras.",
    },
    {
      icon: <FileText size={40} />,
      title: "Consultoria Tributária",
      description:
        "Orientação especializada para redução legal da carga tributária e planejamento fiscal estratégico para seu negócio.",
    },
    {
      icon: <TrendingUp size={40} />,
      title: "Gestão Financeira",
      description:
        "Análise de indicadores financeiros, fluxo de caixa e orientações para melhorar a saúde financeira da sua empresa.",
    },
    {
      icon: <Shield size={40} />,
      title: "Compliance Fiscal",
      description: "Garantimos que sua empresa esteja em conformidade com todas as obrigações fiscais e tributárias.",
    },
  ]

  return (
    <section id="servicos" className="services section">
      <style jsx>{`
        .services {
          background-color: var(--white);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .service-card {
          background-color: var(--white);
          border-radius: var(--border-radius);
          padding: 2rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          transition: var(--transition);
          border-bottom: 3px solid transparent;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
          border-bottom: 3px solid var(--secondary-color);
        }

        .service-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          background-color: var(--gray-100);
          border-radius: 50%;
          margin-bottom: 1.5rem;
          color: var(--secondary-color);
          transition: var(--transition);
        }

        .service-card:hover .service-icon {
          background-color: var(--secondary-color);
          color: var(--white);
        }

        .service-title {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: var(--gray-900);
        }

        .service-description {
          color: var(--gray-700);
          flex-grow: 1;
        }

        .service-link {
          display: inline-flex;
          align-items: center;
          margin-top: 1.5rem;
          color: var(--secondary-color);
          font-weight: 500;
          transition: var(--transition);
        }

        .service-link:hover {
          color: var(--secondary-dark);
        }

        .service-link svg {
          margin-left: 0.5rem;
          transition: var(--transition);
        }

        .service-link:hover svg {
          transform: translateX(5px);
        }
      `}</style>

      <div className="container">
        <div className="section-title">
          <h2>Nossos Serviços</h2>
          <p>Soluções contábeis e tributárias personalizadas para o sucesso do seu negócio</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a href="#contato" className="service-link">
                Saiba mais
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
