"use client";

import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ana Silva",
      position: "Proprietária, Café Aroma",
      image: "/placeholder.svg?height=80&width=80",
      text: "A Conttabily transformou a gestão fiscal do meu pequeno café. Conseguimos reduzir nossa carga tributária em 22% no primeiro ano de parceria!",
    },
    {
      name: "Carlos Mendes",
      position: "CEO, TechSoft",
      image: "/placeholder.svg?height=80&width=80",
      text: "Excelente atendimento e conhecimento técnico. Nos ajudaram a navegar pelo complexo sistema tributário brasileiro enquanto expandíamos nossa startup.",
    },
    {
      name: "Mariana Costa",
      position: "Diretora, Boutique Elegance",
      image: "/placeholder.svg?height=80&width=80",
      text: "Trabalhar com a Conttabily me dá tranquilidade para focar no meu negócio. Eles cuidam de toda a parte contábil com eficiência e profissionalismo.",
    },
  ];

  return (
    <section id="depoimentos" className="testimonials section">
      <style jsx>{`
        .testimonials {
          background-color: var(--white);
          position: relative;
          overflow: hidden;
        }

        .testimonials::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(30, 58, 138, 0.03) 0%,
            rgba(217, 119, 6, 0.03) 100%
          );
          z-index: 1;
        }

        .testimonials-container {
          position: relative;
          z-index: 2;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .testimonial-card {
          background-color: var(--white);
          border-radius: var(--border-radius);
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: var(--transition);
          position: relative;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: 1rem;
          left: 2rem;
          font-size: 5rem;
          line-height: 1;
          font-family: serif;
          color: var(--accent-light);
          opacity: 0.3;
          z-index: -1;
        }

        .testimonial-text {
          font-style: italic;
          margin-bottom: 1.5rem;
          color: var(--gray-700);
          position: relative;
          z-index: 1;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .testimonial-image {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          overflow: hidden;
          position: relative;
          border: 3px solid var(--accent-light);
        }

        .testimonial-info h4 {
          margin-bottom: 0.25rem;
          font-size: 1.1rem;
        }

        .testimonial-position {
          color: var(--gray-600);
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container testimonials-container">
        <div className="section-title">
          <h2>O Que Nossos Clientes Dizem</h2>
          <p>
            Depoimentos de empresários que transformaram seus negócios com nossa
            consultoria
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-image">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p className="testimonial-position">{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
