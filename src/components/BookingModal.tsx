import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { BARBERS, SERVICES, TIME_SLOTS } from '../data/barbershop';

const TODAY_ISO = new Date().toISOString().split('T')[0];

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId?: string;
  initialBarberId?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialServiceId,
  initialBarberId,
  onClose,
}: BookingModalProps) {
  const today = TODAY_ISO;

  const [serviceId, setServiceId] = useState(initialServiceId || SERVICES[0].id);
  const [barberId, setBarberId] = useState(initialBarberId || BARBERS[0].id);
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const selectedBarber = BARBERS.find((b) => b.id === barberId) ?? BARBERS[0];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!clientName.trim() || !whatsapp.trim()) return;
    setConfirmed(true);
  };

  const handleResetAndClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="modal">
        <div className="modal__header">
          <div>
            <span className="eyebrow" style={{ marginBottom: 6 }}>
              Agendamento Online
            </span>
            <h2 id="booking-modal-title" className="modal__title">
              {confirmed ? 'Horário Confirmado' : 'Reserve sua cadeira'}
            </h2>
          </div>
          <button
            type="button"
            className="modal__close"
            aria-label="Fechar modal de agendamento"
            onClick={handleResetAndClose}
          >
            <X size={18} />
          </button>
        </div>

        {confirmed ? (
          <div className="confirmation-box">
            <div className="confirmation-box__icon">
              <CheckCircle2 size={30} />
            </div>
            <p className="section-subtitle">
              Tudo certo, <strong>{clientName}</strong>! Sua reserva foi registrada.
            </p>

            <div className="confirmation-summary">
              <div>
                <strong>Serviço:</strong> {selectedService.name} (R$ {selectedService.price})
              </div>
              <div>
                <strong>Barbeiro:</strong> {selectedBarber.name}
              </div>
              <div>
                <strong>Data e Horário:</strong> {date.split('-').reverse().join('/')} às{' '}
                {timeSlot}
              </div>
              <div>
                <strong>WhatsApp para lembrete:</strong> {whatsapp}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleResetAndClose}
            >
              Fechar e voltar ao site
            </button>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label className="field__label" htmlFor="booking-service">
                Serviço
              </label>
              <select
                id="booking-service"
                className="field__select"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} — R$ {service.price} ({service.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="field">
                <label className="field__label" htmlFor="booking-barber">
                  Barbeiro
                </label>
                <select
                  id="booking-barber"
                  className="field__select"
                  value={barberId}
                  onChange={(e) => setBarberId(e.target.value)}
                >
                  {BARBERS.map((barber) => (
                    <option key={barber.id} value={barber.id}>
                      {barber.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="booking-date">
                  Data
                </label>
                <input
                  id="booking-date"
                  type="date"
                  className="field__input"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <span className="field__label">Horário disponível</span>
              <div className="slots-grid">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-btn ${timeSlot === slot ? 'slot-btn--selected' : ''}`}
                    onClick={() => setTimeSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label className="field__label" htmlFor="booking-name">
                  Seu nome
                </label>
                <input
                  id="booking-name"
                  type="text"
                  className="field__input"
                  placeholder="Ex: João Silva"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label className="field__label" htmlFor="booking-whatsapp">
                  WhatsApp
                </label>
                <input
                  id="booking-whatsapp"
                  type="tel"
                  className="field__input"
                  placeholder="(11) 99999-9999"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
              <CalendarCheck size={18} />
              Confirmar Agendamento · R$ {selectedService.price}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
