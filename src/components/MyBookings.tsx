import React, { useState } from 'react';
import { Booking, Currency } from '../types';
import { 
  Ticket, 
  Plane, 
  Building2, 
  QrCode, 
  ShieldCheck, 
  Download, 
  Share2, 
  Fingerprint, 
  CheckCircle2, 
  Trash2,
  Lock,
  X
} from 'lucide-react';

interface MyBookingsProps {
  bookings: Booking[];
  currency: Currency;
  formatPrice: (usd: number) => string;
  isBiometricLocked: boolean;
  onToggleBiometric: () => void;
  onCancelBooking: (id: string) => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({
  bookings,
  currency,
  formatPrice,
  isBiometricLocked,
  onToggleBiometric,
  onCancelBooking,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'flight' | 'hotel'>('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [isUnlockedTemporarily, setIsUnlockedTemporarily] = useState(false);

  const filteredBookings = bookings.filter((b) => {
    if (activeFilter === 'all') return true;
    return b.type === activeFilter;
  });

  const handleOpenTicket = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowQrModal(true);
  };

  const maskPassport = (passport?: string) => {
    if (!passport) return '••••';
    if (!isBiometricLocked || isUnlockedTemporarily) return passport;
    if (passport.length <= 4) return '••••';
    return `${passport.slice(0, 2)}••••${passport.slice(-2)}`;
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header Banner */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Mening Chiptalarim & Vaucherlar</h2>
              <p className="text-[11px] text-slate-300">Shifrlangan bort talonlari va 5★ vaucherlar</p>
            </div>
          </div>

          {/* Biometric Toggle button */}
          <button
            id="btn-quick-biometric-toggle"
            onClick={onToggleBiometric}
            className={`p-2 rounded-xl border flex items-center gap-1 text-xs transition-all ${
              isBiometricLocked
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
            }`}
            title="Biometrik xavfsizlik"
          >
            <Fingerprint className="w-4 h-4" />
            <span className="text-[10px] font-bold hidden sm:inline">
              {isBiometricLocked ? 'Qulflangan' : 'Ochiq'}
            </span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
              activeFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                : 'bg-slate-950/60 text-slate-400 border-slate-800'
            }`}
          >
            Barchasi ({bookings.length})
          </button>
          <button
            onClick={() => setActiveFilter('flight')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
              activeFilter === 'flight'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                : 'bg-slate-950/60 text-slate-400 border-slate-800'
            }`}
          >
            ✈️ Aviachiptalar ({bookings.filter(b => b.type === 'flight').length})
          </button>
          <button
            onClick={() => setActiveFilter('hotel')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
              activeFilter === 'hotel'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                : 'bg-slate-950/60 text-slate-400 border-slate-800'
            }`}
          >
            🏨 Mehmonxonalar ({bookings.filter(b => b.type === 'hotel').length})
          </button>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-3">
        {filteredBookings.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 space-y-2">
            <Ticket className="w-10 h-10 mx-auto text-slate-600" />
            <h4 className="text-sm font-semibold text-slate-300">Hozircha bandlovlar mavjud emas</h4>
            <p className="text-xs text-slate-500">
              Aviachipta yoki 5 yulduzli mehmonxona xarid qilganingizda ushbu ro'yxatda paydo bo'ladi.
            </p>
          </div>
        ) : (
          filteredBookings.map((booking) => {
            const guest = booking.passengerOrGuestName || booking.passengerName || 'Mijoz';
            const passport = booking.passengerPassport || '';
            const code = booking.bookingCode || booking.referenceCode || 'SFX-998';
            const priceUsd = booking.totalUSD || booking.totalPrice || 400;

            return (
              <div
                key={booking.id}
                className="bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 rounded-3xl p-4 shadow-xl backdrop-blur-md space-y-3 relative overflow-hidden transition-all"
              >
                {/* Top Row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-lg ${
                      booking.type === 'flight' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {booking.type === 'flight' ? '✈️' : '🏨'}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        {booking.type === 'flight' ? 'Bort Taloni (E-Ticket)' : '5★ Mehmonxona Vaucheri'}
                      </span>
                      <h3 className="font-bold text-sm text-white">{booking.title}</h3>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Tasdiqlangan
                  </span>
                </div>

                {/* Subtitle & Date */}
                <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2 text-slate-300">
                    <span className="text-slate-400 shrink-0">Sana & Vaqt:</span>
                    <span className="font-semibold text-white text-right break-words">{booking.date || booking.dates}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-slate-300">
                    <span className="text-slate-400 shrink-0">Yo'lovchi / Mehmon:</span>
                    <span className="font-mono text-white font-bold text-right break-words">{guest}</span>
                  </div>
                  {passport && (
                    <div className="flex items-center justify-between gap-2 text-slate-300">
                      <span className="text-slate-400 shrink-0">Pasport Raqami:</span>
                      <span className="font-mono text-amber-400 font-bold flex items-center gap-1 text-right">
                        {maskPassport(passport)}
                        {isBiometricLocked && (
                          <Lock className="w-3 h-3 text-slate-500 inline shrink-0" />
                        )}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-slate-300 pt-1 border-t border-slate-900">
                    <span className="text-slate-400 shrink-0">Bron Kodi:</span>
                    <span className="font-mono text-emerald-400 font-black text-right break-words">{code}</span>
                  </div>
                </div>

                {/* Security Shield Tag */}
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 px-1">
                  <div className="flex items-center gap-1 text-emerald-400 shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="break-words">256-bit AES Shifrlangan</span>
                  </div>
                  <span className="font-bold text-white text-xs font-mono text-right shrink-0">
                    {formatPrice(priceUsd)}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
                  <button
                    id={`btn-open-ticket-${booking.id}`}
                    onClick={() => handleOpenTicket(booking)}
                    className="flex-1 py-2 text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>QR Talonni Ko'rish</span>
                  </button>

                  <button
                    id={`btn-cancel-booking-${booking.id}`}
                    onClick={() => onCancelBooking(booking.id)}
                    className="p-2 text-slate-400 hover:text-rose-400 bg-slate-950/80 border border-slate-800 hover:border-rose-500/40 rounded-xl transition-all"
                    title="Bekor qilish"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* QR Boarding Pass / Voucher Detail Modal */}
      {showQrModal && selectedBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl p-5 space-y-4">
            {/* Ticket Header */}
            <div className="text-center border-b border-dashed border-slate-700 pb-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-xl">{selectedBooking.type === 'flight' ? '✈️' : '🏨'}</span>
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  SafarX Rasmiy {selectedBooking.type === 'flight' ? 'Bort Taloni' : 'Mehmonxona Vaucheri'}
                </h3>
              </div>
              <p className="text-[11px] text-emerald-400 font-mono">
                KOD: {selectedBooking.bookingCode || selectedBooking.referenceCode} • 256-BIT XAVFSIZ
              </p>
            </div>

            {/* Simulated Digital QR Code */}
            <div className="bg-white p-4 rounded-2xl mx-auto w-48 h-48 flex flex-col items-center justify-center shadow-inner">
              <div className="w-36 h-36 bg-slate-950 p-2 rounded-xl flex items-center justify-center relative overflow-hidden">
                <QrCode className="w-32 h-32 text-white" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/20 to-transparent animate-pulse" />
              </div>
              <span className="text-[9px] text-slate-800 font-mono mt-1 font-bold">
                {(selectedBooking.encryptionHash || selectedBooking.encryptedToken || 'AES256_SAFARX').slice(0, 18)}...
              </span>
            </div>

            {/* Details */}
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Yo'lovchi / Mehmon:</span>
                <span className="text-white font-mono font-bold">{selectedBooking.passengerOrGuestName || selectedBooking.passengerName}</span>
              </div>
              {selectedBooking.passengerPassport && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Pasport:</span>
                  <span className="text-amber-400 font-mono font-bold">{selectedBooking.passengerPassport}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">To'lov holati:</span>
                <span className="text-emerald-400 font-bold">100% To'langan ({formatPrice(selectedBooking.totalUSD || selectedBooking.totalPrice || 400)})</span>
              </div>
            </div>

            {/* Close Button */}
            <button
              id="btn-close-qr-modal"
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-all"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
