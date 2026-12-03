import { useState } from 'react';
import { Barbers } from './components/Barbers';
import { BookingModal } from './components/BookingModal';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedBarberId, setSelectedBarberId] = useState<string | undefined>(undefined);
  const [modalKey, setModalKey] = useState(0);

  const openBooking = (opts?: { serviceId?: string; barberId?: string }) => {
    setSelectedServiceId(opts?.serviceId);
    setSelectedBarberId(opts?.barberId);
    setModalKey((prev) => prev + 1);
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar onOpenBooking={() => openBooking()} />
      <main>
        <Hero onOpenBooking={(serviceId) => openBooking({ serviceId })} />
        <Services onSelectService={(serviceId) => openBooking({ serviceId })} />
        <Barbers onSelectBarber={(barberId) => openBooking({ barberId })} />
        <Experience />
      </main>
      <Footer onOpenBooking={() => openBooking()} />

      <BookingModal
        key={modalKey}
        isOpen={bookingOpen}
        initialServiceId={selectedServiceId}
        initialBarberId={selectedBarberId}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}

export default App;
