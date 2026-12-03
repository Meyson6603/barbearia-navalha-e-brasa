import { Award } from 'lucide-react';
import { BARBERS } from '../data/barbershop';

interface BarbersProps {
  onSelectBarber: (barberId: string) => void;
}

export function Barbers({ onSelectBarber }: BarbersProps) {
  return (
    <section id="barbeiros" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <Award size={15} />
            Nossa Equipe
          </span>
          <h2 className="section-title">Mestres da navalha e da tesoura</h2>
          <p className="section-subtitle">
            Profissionais experientes, apaixonados por visagismo masculino e atendimento
            personalizado.
          </p>
        </div>

        <div className="barbers-grid">
          {BARBERS.map((barber) => (
            <article key={barber.id} className="barber-card">
              <div className="barber-card__avatar" aria-hidden="true">
                {barber.initials}
              </div>
              <h3 className="barber-card__name">{barber.name}</h3>
              <div className="barber-card__role">
                {barber.role} · {barber.experience}
              </div>
              <p className="barber-card__bio">{barber.bio}</p>

              <div className="barber-card__tags">
                {barber.specialties.map((specialty) => (
                  <span key={specialty} className="tag">
                    {specialty}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-outline"
                style={{ width: '100%' }}
                onClick={() => onSelectBarber(barber.id)}
              >
                Agendar com {barber.name.split(' ')[0]}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
