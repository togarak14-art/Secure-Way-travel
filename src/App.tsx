import React, { useState, useEffect } from 'react';
import islandBg from './assets/images/tropical_luxury_island_1787916947998.jpg';
import { 
  COUNTRIES_DATA, 
  LUXURY_HOTELS, 
  FLIGHTS_DATA, 
  INITIAL_BOOKINGS 
} from './data/mockData';
import { 
  Flight, 
  Hotel, 
  HotelRoom, 
  Booking, 
  Currency 
} from './types';
import { FlightSearch } from './components/FlightSearch';
import { HotelBooking } from './components/HotelBooking';
import { CountryGuide } from './components/CountryGuide';
import { SecurityVaultModal } from './components/SecurityVaultModal';
import { MyBookings } from './components/MyBookings';
import { 
  Plane, 
  Building2, 
  Globe, 
  ShieldCheck, 
  Ticket, 
  Smartphone, 
  Maximize2, 
  Coins
} from 'lucide-react';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<'flights' | 'hotels' | 'countries' | 'security' | 'bookings'>('flights');
  
  // App View mode: Mobile frame vs Fullscreen
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  // Currency
  const [currency, setCurrency] = useState<Currency>('USD');
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  // Security Vault state
  const [isBiometricLocked, setIsBiometricLocked] = useState(true);

  // Bookings list (with localStorage persistence fallback)
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('safarx_bookings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_BOOKINGS;
      }
    }
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    localStorage.setItem('safarx_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Currency Formatter Helper
  const formatPrice = (usd: number, uzs?: number): string => {
    if (currency === 'UZS') {
      const calcUzs = uzs ?? usd * 12850;
      return `${calcUzs.toLocaleString()} so'm`;
    }
    if (currency === 'EUR') {
      const eur = Math.round(usd * 0.92);
      return `€${eur.toLocaleString()}`;
    }
    return `$${usd.toLocaleString()}`;
  };

  // Handle Flight Booking
  const handleBookFlight = (flight: Flight, passengerName: string, passengerPassport: string, seat: string, extraServices?: any) => {
    const flightPrice = flight.priceUSD || flight.price || 400;
    const newBooking: Booking = {
      id: `BK-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'flight',
      title: `${flight.fromCity} ➔ ${flight.toCity}`,
      subtitle: `${flight.airline} • ${flight.baggage}`,
      date: `15-Sentyabr, 2026 • ${flight.departureTime}`,
      dates: `15-Sentyabr, 2026 • ${flight.departureTime}`,
      details: {
        flightNumber: flight.flightNumber,
        aircraft: flight.aircraft,
        seat: seat,
        cabinClass: flight.cabinClass,
        extraServices: extraServices
      },
      flightDetails: {
        flightNumber: flight.flightNumber,
        airline: flight.airline,
        fromCode: flight.fromCode,
        toCode: flight.toCode,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        seatNumber: seat,
        aircraft: flight.aircraft,
        baggage: flight.baggage,
        cabinClass: flight.cabinClass
      },
      passengerOrGuestName: passengerName,
      passengerName: passengerName,
      passengerPassport: passengerPassport,
      passengerEmail: `${passengerName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      passengerPhone: '+998 90 123 45 67',
      totalPrice: flightPrice,
      totalUSD: flightPrice,
      totalUZS: flightPrice * 12850,
      paymentMethod: 'Uzcard / Visa (256-bit Shifrlangan)',
      bookingCode: `SFX-${flight.toCode}-${Math.floor(1000 + Math.random() * 9000)}`,
      referenceCode: `SFX-${flight.toCode}-${Math.floor(1000 + Math.random() * 9000)}`,
      qrData: `SAFARX:FLIGHT:${flight.fromCode}-${flight.toCode}:${passengerName}:${passengerPassport}:CONFIRMED:AES256`,
      status: 'Tasdiqlangan',
      createdAt: new Date().toISOString().split('T')[0],
      encryptionHash: 'AES256_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      encryptedToken: 'AES256_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      isSecured: true
    };

    setBookings(prev => [newBooking, ...prev]);
    setActiveTab('bookings');
  };

  // Handle Hotel Booking
  const handleBookHotel = (
    hotel: Hotel, 
    room: HotelRoom, 
    guestName: string, 
    guestPassport: string, 
    dates: { checkIn: string, checkOut: string }, 
    specialRequest: string
  ) => {
    const roomPrice = room.pricePerNightUSD || room.price || 500;
    const newBooking: Booking = {
      id: `BK-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'hotel',
      title: hotel.name,
      subtitle: `${room.name} • (3 kecha)`,
      date: `${dates.checkIn} dan ${dates.checkOut} gacha`,
      dates: `${dates.checkIn} dan ${dates.checkOut} gacha`,
      details: {
        roomName: room.name,
        hotelAddress: hotel.address,
        specialRequest: specialRequest,
        amenities: room.amenities ? room.amenities.join(', ') : ''
      },
      hotelDetails: {
        hotelName: hotel.name,
        roomType: room.name,
        nights: 3,
        checkIn: dates.checkIn,
        checkOut: dates.checkOut,
        hotelAddress: hotel.address
      },
      passengerOrGuestName: guestName,
      passengerName: guestName,
      passengerPassport: guestPassport,
      passengerEmail: `${guestName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      passengerPhone: '+998 90 123 45 67',
      totalPrice: roomPrice * 3,
      totalUSD: roomPrice * 3,
      totalUZS: roomPrice * 3 * 12850,
      paymentMethod: 'Xalqaro Karta (256-bit Shifrlangan)',
      bookingCode: `SX-HTL-${Math.floor(1000 + Math.random() * 9000)}`,
      referenceCode: `SX-HTL-${Math.floor(1000 + Math.random() * 9000)}`,
      qrData: `SAFARX:HOTEL:${hotel.id}:${guestName}:${room.name}:CONFIRMED:AES256`,
      status: 'Tasdiqlangan',
      createdAt: new Date().toISOString().split('T')[0],
      encryptionHash: 'AES256_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      encryptedToken: 'AES256_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      isSecured: true
    };

    setBookings(prev => [newBooking, ...prev]);
    setActiveTab('bookings');
  };

  const handleCancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const handleClearAllData = () => {
    setBookings([]);
    localStorage.removeItem('safarx_bookings');
  };

  return (
    <div 
      className="min-h-screen w-full relative bg-slate-950 text-slate-100 flex flex-col items-center justify-start overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, 0.78), rgba(2, 6, 23, 0.90)), url(${islandBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Ambient Top Ambient Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-amber-500/10 via-teal-500/5 to-transparent pointer-events-none" />

      {/* Main Container - Responsive Mobile Frame or Full Screen */}
      <div className={`w-full transition-all duration-300 relative z-10 flex flex-col ${
        isMobileFrame 
          ? 'max-w-md my-0 sm:my-6 rounded-none sm:rounded-[40px] border-0 sm:border-8 border-slate-900/90 shadow-2xl bg-slate-950/80 backdrop-blur-2xl ring-1 ring-white/10 overflow-hidden min-h-screen sm:min-h-[860px]' 
          : 'max-w-5xl my-0 sm:my-4 rounded-none sm:rounded-3xl border-0 sm:border border-slate-800/80 shadow-2xl bg-slate-950/85 backdrop-blur-2xl p-2 sm:p-6 min-h-screen'
      }`}>
        
        {/* Mobile Status Bar Simulation (only in mobile frame) */}
        {isMobileFrame && (
          <div className="hidden sm:flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold text-slate-300">
            <span>09:41</span>
            <div className="w-24 h-4 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800/80">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-800" />
            </div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span>5G</span>
              <span className="text-emerald-400">100% ⚡</span>
            </div>
          </div>
        )}

        {/* Top App Header */}
        <header className="px-4 py-3 border-b border-slate-800/80 flex items-center justify-between backdrop-blur-md sticky top-0 z-40 bg-slate-950/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-300 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <Plane className="w-5 h-5 -rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-extrabold text-base tracking-tight text-white flex items-center">
                  Safar<span className="text-amber-400">X</span>
                </h1>
                <span className="text-[9px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded-md">
                  5★ LUXE
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Xavfsiz Mobil Sayohat Ilovasi</p>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            {/* Currency Selector */}
            <div className="relative">
              <button
                id="btn-currency-toggle"
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="px-2.5 py-1 text-xs font-bold bg-slate-900/90 hover:bg-slate-800 text-amber-400 border border-slate-800 rounded-xl flex items-center gap-1 transition-all cursor-pointer"
              >
                <Coins className="w-3 h-3 text-amber-400" />
                <span>{currency}</span>
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-28 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1 z-50 animate-in fade-in zoom-in-95">
                  {(['USD', 'UZS', 'EUR'] as Currency[]).map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 text-xs rounded-lg font-medium transition-all cursor-pointer ${
                        currency === c ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {c === 'USD' && '🇺🇸 USD ($)'}
                      {c === 'UZS' && '🇺🇿 UZS (so\'m)'}
                      {c === 'EUR' && '🇪🇺 EUR (€)'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Frame Size Toggle */}
            <button
              id="btn-toggle-frame-mode"
              onClick={() => setIsMobileFrame(!isMobileFrame)}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-900/90 border border-slate-800 rounded-xl transition-all hidden sm:flex cursor-pointer"
              title={isMobileFrame ? "Katta ekran ko'rinishiga o'tish" : "Mobil telefon ko'rinishiga o'tish"}
            >
              {isMobileFrame ? <Maximize2 className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Real-time Security & Island Paradise Ticker */}
        <div className="px-4 py-2 bg-gradient-to-r from-emerald-950/40 via-slate-950/80 to-amber-950/40 border-b border-slate-800/60 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>256-bit AES Shifrlash Faol</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400 text-[10px]">
            <span className="text-amber-400">🌴 Orol Jannati</span>
            <span>• 100% Xavfsiz Xarid</span>
          </div>
        </div>

        {/* Content Body */}
        <main className="flex-1 p-3 sm:p-4 overflow-y-auto">
          {activeTab === 'flights' && (
            <FlightSearch
              flights={FLIGHTS_DATA}
              currency={currency}
              formatPrice={formatPrice}
              onBookFlight={handleBookFlight}
            />
          )}

          {activeTab === 'hotels' && (
            <HotelBooking
              hotels={LUXURY_HOTELS}
              currency={currency}
              formatPrice={formatPrice}
              onBookHotel={handleBookHotel}
            />
          )}

          {activeTab === 'countries' && (
            <CountryGuide
              countries={COUNTRIES_DATA}
              onSelectCountryForFlights={() => setActiveTab('flights')}
              onSelectCountryForHotels={() => setActiveTab('hotels')}
            />
          )}

          {activeTab === 'security' && (
            <SecurityVaultModal
              isBiometricLocked={isBiometricLocked}
              setIsBiometricLocked={setIsBiometricLocked}
              onClearAllData={handleClearAllData}
            />
          )}

          {activeTab === 'bookings' && (
            <MyBookings
              bookings={bookings}
              currency={currency}
              formatPrice={formatPrice}
              isBiometricLocked={isBiometricLocked}
              onToggleBiometric={() => setIsBiometricLocked(!isBiometricLocked)}
              onCancelBooking={handleCancelBooking}
            />
          )}
        </main>

        {/* Bottom App Navigation Bar */}
        <nav className="sticky bottom-0 z-40 bg-slate-950/95 border-t border-slate-800/90 backdrop-blur-xl px-1 sm:px-2 py-2 flex items-center justify-between gap-1">
          <button
            id="nav-tab-flights"
            onClick={() => setActiveTab('flights')}
            className={`flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all cursor-pointer ${
              activeTab === 'flights'
                ? 'text-amber-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl ${activeTab === 'flights' ? 'bg-amber-500/20 text-amber-400' : ''}`}>
              <Plane className="w-5 h-5 shrink-0" />
            </div>
            <span className="text-[10px] mt-0.5 truncate max-w-full">Chiptalar</span>
          </button>

          <button
            id="nav-tab-hotels"
            onClick={() => setActiveTab('hotels')}
            className={`flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all cursor-pointer ${
              activeTab === 'hotels'
                ? 'text-amber-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl ${activeTab === 'hotels' ? 'bg-amber-500/20 text-amber-400' : ''}`}>
              <Building2 className="w-5 h-5 shrink-0" />
            </div>
            <span className="text-[10px] mt-0.5 truncate max-w-full">5★ Mehmonxona</span>
          </button>

          <button
            id="nav-tab-countries"
            onClick={() => setActiveTab('countries')}
            className={`flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all cursor-pointer ${
              activeTab === 'countries'
                ? 'text-amber-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl ${activeTab === 'countries' ? 'bg-amber-500/20 text-amber-400' : ''}`}>
              <Globe className="w-5 h-5 shrink-0" />
            </div>
            <span className="text-[10px] mt-0.5 truncate max-w-full">Davlatlar</span>
          </button>

          <button
            id="nav-tab-security"
            onClick={() => setActiveTab('security')}
            className={`flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all cursor-pointer relative ${
              activeTab === 'security'
                ? 'text-emerald-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl ${activeTab === 'security' ? 'bg-emerald-500/20 text-emerald-400' : ''}`}>
              <ShieldCheck className="w-5 h-5 shrink-0" />
            </div>
            <span className="text-[10px] mt-0.5 truncate max-w-full">Xavfsizlik</span>
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>

          <button
            id="nav-tab-bookings"
            onClick={() => setActiveTab('bookings')}
            className={`flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all cursor-pointer relative ${
              activeTab === 'bookings'
                ? 'text-amber-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl ${activeTab === 'bookings' ? 'bg-amber-500/20 text-amber-400' : ''}`}>
              <Ticket className="w-5 h-5 shrink-0" />
            </div>
            <span className="text-[10px] mt-0.5 truncate max-w-full">Chiptalarim</span>
            {bookings.length > 0 && (
              <span className="absolute top-0.5 right-1.5 px-1.5 py-0.2 text-[9px] font-black bg-amber-500 text-slate-950 rounded-full">
                {bookings.length}
              </span>
            )}
          </button>
        </nav>
      </div>
    </div>
  );
}
