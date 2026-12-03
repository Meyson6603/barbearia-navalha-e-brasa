import { AtSign, Clock, MapPin, Phone, Scissors } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer id="contato" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="brand" style={{ marginBottom: 18 }}>
              <span className="brand__mark">
                <Scissors size={20} />
              </span>
              <span className="brand__text">
                <span className="brand__name">Navalha &amp; Brasa</span>
                <span className="brand__tag">Barbearia Clássica</span>
              </span>
            </div>
            <p className="section-subtitle" style={{ maxWidth: 360, marginBottom: 22 }}>
              Tradição, precisão e hospitalidade masculina em cada atendimento. Seu ritual semanal
              começa aqui.
            </p>
            <button type="button" className="btn btn-primary" onClick={onOpenBooking}>
              Agendar meu horário
            </button>
          </div>

          <div>
            <h3 className="footer__heading">Horários de Atendimento</h3>
            <ul className="footer__list">
              <li className="footer__list-item">
                <Clock size={16} color="#d4af37" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>Terça a Sexta: 09h30 às 20h30</span>
              </li>
              <li className="footer__list-item">
                <Clock size={16} color="#d4af37" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>Sábado: 09h00 às 18h00</span>
              </li>
              <li className="footer__list-item">
                <Clock size={16} color="#7c7870" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>Domingo e Segunda: Fechado</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Onde Estamos</h3>
            <ul className="footer__list">
              <li className="footer__list-item">
                <MapPin size={16} color="#d4af37" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>Rua Augusta, 1420 — Jardins, São Paulo/SP</span>
              </li>
              <li className="footer__list-item">
                <Phone size={16} color="#d4af37" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>(11) 99420-8811 (WhatsApp)</span>
              </li>
              <li className="footer__list-item">
                <AtSign size={16} color="#d4af37" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>@navalhaebrasa.sp</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {CURRENT_YEAR} Barbearia Navalha &amp; Brasa. Todos os direitos reservados.</span>
          <span>Feito com navalha afiada e café quente.</span>
        </div>
      </div>
    </footer>
  );
}
