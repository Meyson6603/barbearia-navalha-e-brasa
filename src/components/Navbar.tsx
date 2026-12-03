import { useEffect, useState } from 'react';
import { Calendar, Menu, Scissors, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="brand" aria-label="Navalha & Brasa - Início">
          <span className="brand__mark">
            <Scissors size={20} />
          </span>
          <span className="brand__text">
            <span className="brand__name">Navalha &amp; Brasa</span>
            <span className="brand__tag">Barbearia Clássica</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          <a href="#servicos" className="nav-link">
            Serviços
          </a>
          <a href="#barbeiros" className="nav-link">
            Barbeiros
          </a>
          <a href="#experiencia" className="nav-link">
            O Espaço
          </a>
          <a href="#contato" className="nav-link">
            Contato
          </a>
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-primary" onClick={onOpenBooking}>
            <Calendar size={17} />
            Agendar Horário
          </button>
        </div>

        <button
          type="button"
          className="mobile-toggle"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          <a href="#servicos" className="nav-link" onClick={handleNavClick}>
            Serviços
          </a>
          <a href="#barbeiros" className="nav-link" onClick={handleNavClick}>
            Barbeiros
          </a>
          <a href="#experiencia" className="nav-link" onClick={handleNavClick}>
            O Espaço
          </a>
          <a href="#contato" className="nav-link" onClick={handleNavClick}>
            Contato
          </a>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
          >
            <Calendar size={17} />
            Agendar Horário
          </button>
        </div>
      )}
    </header>
  );
}
