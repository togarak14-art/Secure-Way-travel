import React, { useState } from 'react';
import { Hotel, HotelRoom, Currency } from '../types';
import { 
  Building2, 
  Star, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  Lock, 
  BedDouble,
  X
} from 'lucide-react';

interface HotelBookingProps {
  hotels: Hotel[];
  currency: Currency;
  formatPrice: (usd: number) => string;
  onBookHotel: (
    hotel: Hotel, 
    room: HotelRoom, 
    guestName: string, 
    guestPassport: string, 
    dates: { checkIn: string, checkOut: string }, 
    specialRequest: string
  ) => void;
}

export const HotelBooking: React.FC<HotelBookingProps> = ({
  hotels,
  currency,
  formatPrice,
  onBookHotel,
}) => {
  const [selectedCountryFilter, setSelectedCountryFilter] = useState<string>('all');
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<HotelRoom | null>(null);

  // Booking form state
  const [guestName, setGuestName] = useState('Anvar Rahimov');
  const [guestPassport, setGuestPassport] = useState('FA 1849821');
  const [checkInDate, setCheckInDate] = useState('2026-09-15');
  const [checkOutDate, setCheckOutDate] = useState('2026-09-18');
  const [specialRequest, setSpecialRequest] = useState('Dengiz/Okean manzarasi va asal oyi bezaklari');
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredHotels = hotels.filter((h) => {
    if (selectedCountryFilter !== 'all' && !h.country.toLowerCase().includes(selectedCountryFilter.toLowerCase())) return false;
    return true;
  });

  const handleOpenRoomBooking = (hotel: Hotel, room: HotelRoom) => {
    setSelectedHotel(hotel);
    setSelectedRoom(room);
    setBookingSuccess(false);
  };

  const handleConfirmReservation = () => {
    if (!selectedHotel || !selectedRoom) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setBookingSuccess(true);
      setTimeout(() => {
        onBookHotel(
          selectedHotel,
          selectedRoom,
          guestName,
          guestPassport,
          { checkIn: checkInDate, checkOut: checkOutDate },
          specialRequest
        );
        setSelectedHotel(null);
        setSelectedRoom(null);
        setBookingSuccess(false);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header Banner */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 shadow-xl backdrop-blur-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Building2 className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-white">5 Yulduzli Lyuks Mehmonxonalar</h2>
              <p className="text-[10px] text-slate-400">Dunyodagi eng sara VIP kurortlar va xususiy orol villalari</p>
            </div>
          </div>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
            ★★★★★ 5-STAR
          </span>
        </div>

        {/* Country Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1">
          {[
            { label: 'Barchasi', value: 'all' },
            { label: '🇲🇻 Maldiv orollari', value: 'Maldiv' },
            { label: '🇦🇪 Dubay (BAA)', value: 'Dubay' },
            { label: '🇹🇷 Turkiya', value: 'Turkiya' },
            { label: '🇮🇩 Bali (Indoneziya)', value: 'Bali' },
          ].map((c) => (
            <button
              key={c.value}
              onClick={() => setSelectedCountryFilter(c.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                selectedCountryFilter === c.value
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hotel Cards List */}
      <div className="space-y-4">
        {filteredHotels.map((hotel) => {
          const roomsList = hotel.rooms || hotel.roomTypes || [];
          const badges = hotel.securityBadges || (hotel.securityBadge ? [hotel.securityBadge] : ['256-bit Shifrlangan Kafolat']);
          const startingPrice = hotel.pricePerNight || hotel.pricePerNightUSD || 700;

          return (
            <div
              key={hotel.id}
              className="bg-slate-900/90 border border-slate-800/90 hover:border-amber-500/40 rounded-3xl overflow-hidden shadow-xl backdrop-blur-md transition-all space-y-3 group"
            >
              {/* Main Hotel Banner Image */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Stars & Location Tag */}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-lg flex items-center gap-0.5 shadow-lg">
                    <Star className="w-3 h-3 fill-slate-950" />
                    {hotel.stars} YULDUZLI
                  </span>
                  <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-lg border border-white/10">
                    {hotel.country}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-amber-500/30 px-2 py-1 rounded-xl text-center">
                  <span className="text-amber-400 font-black text-xs block">★ {hotel.rating}</span>
                  <span className="text-[9px] text-slate-400 block">{hotel.reviewsCount} sharh</span>
                </div>

                {/* Title & Address */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-base font-bold text-white leading-tight drop-shadow-md">{hotel.name}</h3>
                  <p className="text-[11px] text-slate-300 flex items-center gap-1 mt-0.5 drop-shadow">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{hotel.address}</span>
                  </p>
                </div>
              </div>

              {/* Hotel Info Body */}
              <div className="p-4 pt-0 space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  {hotel.description}
                </p>

                {/* Amenities Grid */}
                <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-300 bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800">
                  {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                      <span className="truncate">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Security Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {badges.map((badge, idx) => (
                    <span key={idx} className="text-[10px] bg-emerald-950/50 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Available 5-Star Rooms */}
                <div className="space-y-2 pt-1 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5" />
                    Mavjud Lyuks Xonalar va Villalar
                  </h4>

                  <div className="space-y-2">
                    {roomsList.map((room) => {
                      const roomPrice = room.pricePerNightUSD || room.price || startingPrice;
                      const roomAmenities = room.amenities || room.features || ['VIP Xizmat'];
                      return (
                        <div
                          key={room.id || room.name}
                          className="bg-slate-950 p-3 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col sm:flex-row gap-3 items-center justify-between"
                        >
                          <div className="flex gap-3 items-center w-full sm:w-auto min-w-0 flex-1">
                            {room.image && (
                              <img
                                src={room.image}
                                alt={room.name}
                                className="w-16 h-16 rounded-xl object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <h5 className="font-bold text-xs text-white leading-tight break-words">{room.name}</h5>
                              <span className="text-[10px] text-slate-400 block mt-0.5 break-words">
                                {room.size || room.capacity} • {room.bedType} {room.view ? `• ${room.view}` : ''}
                              </span>
                              <span className="text-[10px] text-emerald-400 font-medium block mt-0.5 break-words">
                                ✓ {roomAmenities.slice(0, 3).join(', ')}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-slate-800 shrink-0">
                            <div className="text-right">
                              <span className="text-[9px] text-slate-400 block">1 kecha narxi:</span>
                              <span className="text-sm font-black text-amber-400 font-mono">
                                {formatPrice(roomPrice)}
                              </span>
                            </div>

                            <button
                              id={`btn-book-room-${room.id || 'select'}`}
                              onClick={() => handleOpenRoomBooking(hotel, room)}
                              className="px-3 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0"
                            >
                              Band Qilish
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="pb-2"></div>
            </div>
          );
        })}
      </div>

      {/* 5-Star Hotel Reservation Modal */}
      {selectedHotel && selectedRoom && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">5★ Mehmonxona Bandlovi</h3>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> 256-bit Shifrlangan Kafolat
                  </p>
                </div>
              </div>
              <button
                id="btn-close-hotel-modal"
                onClick={() => {
                  setSelectedHotel(null);
                  setSelectedRoom(null);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-white bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Hotel & Room Summary */}
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs space-y-2">
              <div className="flex justify-between font-bold text-white">
                <span className="text-amber-400">{selectedHotel.name}</span>
              </div>
              <p className="text-[11px] text-slate-300 font-semibold">{selectedRoom.name}</p>
              <p className="text-[10px] text-slate-400">{selectedHotel.address}</p>
            </div>

            {/* Dates & Guests Input */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Kirish Sanasi (Check-in):</label>
                <input
                  id="input-hotel-checkin"
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                />
              </div>
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Chiqish Sanasi (Check-out):</label>
                <input
                  id="input-hotel-checkout"
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Guest Details */}
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Mehmon F.I.Sh (Xorijiy pasport bo'yicha):</label>
                <input
                  id="input-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Xorijiy Pasport Raqami:</label>
                <input
                  id="input-guest-passport"
                  type="text"
                  value={guestPassport}
                  onChange={(e) => setGuestPassport(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Maxsus istaklar (VIP talablar):</label>
                <textarea
                  id="input-special-request"
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Price calculation */}
            {(() => {
              const roomPrice = selectedRoom.pricePerNightUSD || selectedRoom.price || 500;
              const totalCost = roomPrice * 3;
              return (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] space-y-1 text-slate-400">
                  <div className="flex justify-between">
                    <span>3 kechalik lyuks turar joy:</span>
                    <span className="text-slate-200 font-mono">${totalCost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shaxsiy Butler va Nonushta:</span>
                    <span className="text-emerald-400 font-bold">BEPUL (0$)</span>
                  </div>
                  <div className="flex justify-between font-bold text-white pt-1 border-t border-slate-800">
                    <span>Jami to'lov:</span>
                    <span className="text-amber-400 font-mono">
                      {formatPrice(totalCost)}
                    </span>
                  </div>
                </div>
              );
            })()}

            {/* Confirm button */}
            <button
              id="btn-confirm-hotel-reservation"
              onClick={handleConfirmReservation}
              disabled={isProcessing || bookingSuccess || !guestName || !guestPassport}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  <span>Mehmonxona Tizimiga Shifrlangan Ulanish...</span>
                </>
              ) : bookingSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-slate-950" />
                  <span>5★ Mehmonxona Band Qilindi!</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>VIP Bandlovni Tasdiqlash</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
