import { useState } from 'react';
import { Clock, Scissors } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategory } from '../data/barbershop';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todos');

  const filteredServices =
    activeCategory === 'Todos'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="servicos" className="section services-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Scissors size={15} />
            Menu de Serviços
          </span>
          <h2 className="section-title">Precisão técnica em cada detalhe</h2>
          <p className="section-subtitle">
            Escolha o serviço ideal para o seu momento. Todos incluem consultoria de estilo e
            bebida cortesia da casa.
          </p>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Filtrar serviços por categoria">
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`category-tab ${activeCategory === category ? 'category-tab--active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {filteredServices.map((service) => (
            <article key={service.id} className="service-card">
              <div>
                <div className="service-card__top">
                  <h3 className="service-card__name">{service.name}</h3>
                  {service.popular && <span className="service-card__badge">Destaque</span>}
                </div>
                <p className="service-card__desc">{service.description}</p>
              </div>

              <div className="service-card__footer">
                <div>
                  <div className="service-card__price">R$ {service.price}</div>
                  <div className="service-card__duration">
                    <Clock size={14} />
                    {service.duration}
                  </div>
                </div>
                <button
                  type="button"
                  className="service-card__cta"
                  onClick={() => onSelectService(service.id)}
                >
                  Agendar
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
