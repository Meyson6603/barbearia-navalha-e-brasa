import { Coffee, Flame, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { AMENITIES, TESTIMONIALS, type AmenityItem } from '../data/barbershop';

function renderAmenityIcon(icon: AmenityItem['icon']) {
  switch (icon) {
    case 'coffee':
      return <Coffee size={22} />;
    case 'flame':
      return <Flame size={22} />;
    case 'sparkles':
      return <Sparkles size={22} />;
    case 'shield':
      return <ShieldCheck size={22} />;
  }
}

export function Experience() {
  return (
    <section id="experiencia" className="section experience-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Flame size={15} />
            O Espaço &amp; Ritual
          </span>
          <h2 className="section-title">Mais que um corte, uma pausa no seu dia</h2>
          <p className="section-subtitle">
            Cuidamos de cada detalhe para que você saia renovado — do aroma de eucalipto na
            toalha quente à seleção de cafés especiais.
          </p>
        </div>

        <div className="amenities-grid">
          {AMENITIES.map((item) => (
            <article key={item.id} className="amenity-card">
              <div className="amenity-card__icon">{renderAmenityIcon(item.icon)}</div>
              <h3 className="amenity-card__title">{item.title}</h3>
              <p className="amenity-card__desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="section-header section-header--center">
          <span className="eyebrow">
            <Star size={15} />
            Avaliações Reais
          </span>
          <h2 className="section-title">Quem senta na cadeira, volta</h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((review) => (
            <article key={review.id} className="testimonial-card">
              <div>
                <div className="testimonial-card__stars" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-card__quote">“{review.quote}”</p>
              </div>
              <div>
                <div className="testimonial-card__author">{review.author}</div>
                <div className="testimonial-card__meta">{review.service}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
