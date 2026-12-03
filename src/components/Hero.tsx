import { ArrowRight, Calendar, Sparkles, Star } from 'lucide-react';

interface HeroProps {
  onOpenBooking: (serviceId?: string) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div>
          <span className="eyebrow">
            <Sparkles size={15} />
            Tradição &amp; Estilo desde 2014
          </span>
          <h1 className="hero__title">
            A arte da <em>navalha</em> para quem exige presença.
          </h1>
          <p className="hero__description">
            Cortes sob medida, barboterapia com toalha quente e um espaço pensado para você
            desacelerar com um bom café ou cerveja artesanal.
          </p>
          <div className="hero__ctas">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenBooking('combo-navalha-brasa')}
            >
              <Calendar size={18} />
              Reservar Agora
            </button>
            <a href="#servicos" className="btn btn-outline">
              Ver Tabela de Serviços
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero__stats">
            <div>
              <div className="stat__value">+12 anos</div>
              <div className="stat__label">de tradição em visagismo</div>
            </div>
            <div>
              <div className="stat__value">4.9 ★</div>
              <div className="stat__label">em +850 avaliações</div>
            </div>
            <div>
              <div className="stat__value">100%</div>
              <div className="stat__label">horário pontual</div>
            </div>
          </div>
        </div>

        <aside className="hero__card" aria-label="Destaques da casa">
          <div className="hero__card-badge">
            <Star size={14} fill="currentColor" />
            Mais pedidos da semana
          </div>
          <h2 className="hero__card-title">Ritual Navalha &amp; Brasa</h2>
          <p className="hero__card-copy">
            Atendimento sem pressa, consultoria de estilo e acabamento preciso na navalha.
          </p>

          <ul className="hero__card-list">
            <li className="hero__card-item">
              <span>Corte Assinatura</span>
              <span className="hero__card-price">R$ 75</span>
            </li>
            <li className="hero__card-item">
              <span>Barboterapia Clássica</span>
              <span className="hero__card-price">R$ 65</span>
            </li>
            <li className="hero__card-item">
              <span>Combo Navalha &amp; Brasa</span>
              <span className="hero__card-price">R$ 125</span>
            </li>
          </ul>

          <button
            type="button"
            className="btn btn-outline"
            style={{ width: '100%' }}
            onClick={() => onOpenBooking('corte-assinatura')}
          >
            Garantir meu horário hoje
          </button>
        </aside>
      </div>
    </section>
  );
}
