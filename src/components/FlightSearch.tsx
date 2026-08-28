import React, { useState, useMemo } from 'react';
import { Flight, Currency } from '../types';
import { 
  Plane, 
  Search, 
  ArrowRightLeft, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  SlidersHorizontal, 
  Luggage, 
  CheckCircle2, 
  Tag, 
  ArrowUpDown, 
  MapPin,
  Lock,
  ChevronRight,
  TrendingDown,
  Info,
  CreditCard,
  QrCode,
  Download,
  Share2,
  AlertCircle,
  Armchair,
  Utensils,
  Wifi,
  Zap,
  HelpCircle,
  Check,
  ChevronDown,
  X,
  Smartphone,
  Flame,
  Filter
} from 'lucide-react';

interface FlightSearchProps {
  flights: Flight[];
  currency: Currency;
  formatPrice: (usd: number) => string;
  onBookFlight: (flight: Flight, passengerName: string, passengerPassport: string, seat: string, extraServices?: any) => void;
}

export const FlightSearch: React.FC<FlightSearchProps> = ({
  flights,
  currency,
  formatPrice,
  onBookFlight,
}) => {
  // Trip Type
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip' | 'multicity'>('oneway');
  
  // Search parameters
  const [originCity, setOriginCity] = useState('Toshkent (TAS)');
  const [selectedToCountry, setSelectedToCountry] = useState<string>('all');
  const [departureDate, setDepartureDate] = useState('2026-09-15');
  const [returnDate, setReturnDate] = useState('2026-09-22');
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [cabinClass, setCabinClass] = useState<'economy' | 'business'>('economy');
  const [passengerDropdownOpen, setPassengerDropdownOpen] = useState(false);

  // Filters
  const [selectedAirline, setSelectedAirline] = useState<string>('all');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(800);
  const [stopsFilter, setStopsFilter] = useState<'all' | 'direct' | '1stop'>('all');
  const [departureTimeFilter, setDepartureTimeFilter] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [baggageOnly, setBaggageOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'cheapest' | 'fastest' | 'discount' | 'recommended'>('cheapest');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Selected date in the low-fare calendar ribbon
  const [activeCalendarDate, setActiveCalendarDate] = useState('15-Sent');

  // Flight Detail Modal
  const [detailFlight, setDetailFlight] = useState<Flight | null>(null);

  // Booking Flow States
  const [bookingFlight, setBookingFlight] = useState<Flight | null>(null);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3 | 4 | 5>(1); // 1: Passengers, 2: Seat, 3: Extras, 4: Payment, 5: Boarding Pass

  // Passenger form
  const [firstName, setFirstName] = useState('Anvar');
  const [lastName, setLastName] = useState('Rahimov');
  const [passportNumber, setPassportNumber] = useState('FA 1849821');
  const [passportExpiry, setPassportExpiry] = useState('2032-11-10');
  const [birthDate, setBirthDate] = useState('1994-06-15');
  const [nationality, setNationality] = useState('O\'zbekiston');
  const [phone, setPhone] = useState('+998 90 123 45 67');
  const [email, setEmail] = useState('anvar.rahimov@example.com');

  // Seat selection
  const [selectedSeat, setSelectedSeat] = useState<string>('14A');
  const [seatExtraCost, setSeatExtraCost] = useState<number>(0);

  // Extra services
  const [extraBaggage, setExtraBaggage] = useState(false); // +$25 (10kg)
  const [specialMeal, setSpecialMeal] = useState<'standard' | 'halal' | 'vegan'>('halal');
  const [travelInsurance, setTravelInsurance] = useState(true); // +$12
  const [smsNotification, setSmsNotification] = useState(true); // +$2

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'uzcard' | 'visa' | 'payme' | 'click' | 'applepay' | 'uzumnasiya'>('uzcard');
  const [cardNumber, setCardNumber] = useState('8600 1428 9921 4410');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('821');
  const [cardHolder, setCardHolder] = useState('ANVAR RAHIMOV');
  const [installmentPlan, setInstallmentPlan] = useState<'3' | '6' | '12'>('6');

  // 3D Secure SMS Verification simulation
  const [smsCode, setSmsCode] = useState('');
  const [smsStepActive, setSmsStepActive] = useState(false);
  const [smsTimer, setSmsTimer] = useState(60);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [confirmedBookingData, setConfirmedBookingData] = useState<any>(null);

  // AI Cheap flight tips modal
  const [showAiAdvisor, setShowAiAdvisor] = useState(false);

  // Origin cities
  const originOptions = [
    { label: 'Toshkent (TAS)', code: 'TAS' },
    { label: 'Samarqand (SKD)', code: 'SKD' },
    { label: 'Buxoro (BHK)', code: 'BHK' },
    { label: 'Farg\'ona (FEG)', code: 'FEG' },
    { label: 'Urganch (UGC)', code: 'UGC' },
  ];

  // Destination options
  const destinationList = [
    { label: 'Barcha yo\'nalishlar', value: 'all', flag: '🌍' },
    { label: 'Maldiv Orollari (MLE)', value: 'Maldiv Orollari', flag: '🇲🇻' },
    { label: 'Dubay (DXB)', value: 'Birlashgan Arab Amirliklari (Dubay)', flag: '🇦🇪' },
    { label: 'Istanbul (IST)', value: 'Turkiya (Istanbul & Antaliya)', flag: '🇹🇷' },
    { label: 'Bali / Denpasar (DPS)', value: 'Indoneziya (Bali Oroli)', flag: '🇮🇩' },
    { label: 'Jidda / Makka (JED)', value: 'Saudiya Arabistoni', flag: '🇸🇦' },
    { label: 'Frankfurt (FRA)', value: 'Germaniya', flag: '🇩🇪' },
  ];

  // Airline options
  const airlinesList = [
    { label: 'Barcha aviakompaniyalar', value: 'all' },
    { label: 'Uzbekistan Airways', value: 'Uzbekistan Airways' },
    { label: 'Turkish Airlines', value: 'Turkish Airlines' },
    { label: 'FlyDubai', value: 'FlyDubai' },
    { label: 'Centrum Air', value: 'Centrum Air' },
    { label: 'Qatar Airways', value: 'Qatar Airways' },
    { label: 'Qanot Sharq', value: 'Qanot Sharq' },
  ];

  // Flexible dates lowest fare ribbon
  const flexibleDates = [
    { date: '13-Sent', day: 'Juma', price: 210 },
    { date: '14-Sent', day: 'Shanba', price: 195 },
    { date: '15-Sent', day: 'Yakshanba', price: 185, isCheapest: true },
    { date: '16-Sent', day: 'Dushanba', price: 220 },
    { date: '17-Sent', day: 'Seshanba', price: 205 },
    { date: '18-Sent', day: 'Chorshanba', price: 190 },
    { date: '19-Sent', day: 'Payshanba', price: 240 },
  ];

  // Swap Origin and Destination
  const handleSwapAirports = () => {
    // Just a delightful interactive trigger
    const temp = originCity;
    if (originCity.includes('TAS')) setOriginCity('Samarqand (SKD)');
    else setOriginCity('Toshkent (TAS)');
  };

  // Filter and sort flights
  const filteredFlights = useMemo(() => {
    return flights
      .filter((f) => {
        // Country filter
        if (selectedToCountry !== 'all' && f.country !== selectedToCountry) return false;
        
        // Airline filter
        if (selectedAirline !== 'all' && !f.airline.toLowerCase().includes(selectedAirline.toLowerCase())) return false;

        // Price filter
        if (f.price > maxPriceFilter) return false;

        // Stops filter
        if (stopsFilter === 'direct' && !f.isDirect) return false;
        if (stopsFilter === '1stop' && f.stops !== 1) return false;

        // Baggage filter
        if (baggageOnly && !f.baggage.includes('bepul') && !f.baggage.includes('kg')) return false;

        // Time of day filter
        if (departureTimeFilter !== 'all') {
          const hour = parseInt(f.departureTime.split(':')[0], 10);
          if (departureTimeFilter === 'morning' && (hour < 5 || hour >= 12)) return false;
          if (departureTimeFilter === 'afternoon' && (hour < 12 || hour >= 18)) return false;
          if (departureTimeFilter === 'evening' && (hour < 18 && hour >= 5)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'cheapest') return a.price - b.price;
        if (sortBy === 'discount') return (b.discountPercentage || 0) - (a.discountPercentage || 0);
        if (sortBy === 'fastest') return (a.durationMinutes || 300) - (b.durationMinutes || 300);
        if (sortBy === 'recommended') return (b.rating || 4.5) - (a.rating || 4.5);
        return 0;
      });
  }, [flights, selectedToCountry, selectedAirline, maxPriceFilter, stopsFilter, departureTimeFilter, baggageOnly, sortBy]);

  // Calculate Total Price for Booking
  const calculateTotalPrice = () => {
    if (!bookingFlight) return 0;
    let base = bookingFlight.price * (adultsCount + childrenCount * 0.75);
    if (seatExtraCost) base += seatExtraCost;
    if (extraBaggage) base += 25;
    if (travelInsurance) base += 12;
    if (smsNotification) base += 2;
    return Math.round(base);
  };

  // Start Booking Flow
  const handleStartBooking = (flight: Flight) => {
    setBookingFlight(flight);
    setBookingStep(1);
    setSeatExtraCost(0);
    setSelectedSeat('14A');
    setSmsStepActive(false);
    setPaymentSuccess(false);
  };

  // Handle SMS 3D-Secure Trigger
  const handleTriggerPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setSmsStepActive(true);
      setSmsTimer(60);
      setSmsCode('');
    }, 1000);
  };

  // Handle Final SMS Verification and Booking Generation
  const handleVerifySmsAndComplete = () => {
    if (!bookingFlight) return;
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setPaymentSuccess(true);
      const totalUSD = calculateTotalPrice();
      const pnr = `SFX-${bookingFlight.toCode}-${Math.floor(10000 + Math.random() * 90000)}`;
      const fullName = `${firstName} ${lastName}`.trim() || 'Hurmatli Yo\'lovchi';

      const bookingRecord = {
        flight: bookingFlight,
        passengerName: fullName,
        passengerPassport: passportNumber,
        seat: selectedSeat,
        pnr: pnr,
        totalUSD: totalUSD,
        extraServices: {
          baggage: extraBaggage ? '+10kg Qo\'shimcha' : 'Standart',
          meal: specialMeal,
          insurance: travelInsurance,
          sms: smsNotification
        }
      };

      setConfirmedBookingData(bookingRecord);
      setBookingStep(5); // Show Boarding Pass / Confirmation

      // Save to App State / My Bookings
      onBookFlight(
        bookingFlight,
        fullName,
        passportNumber,
        selectedSeat,
        bookingRecord.extraServices
      );
    }, 1200);
  };

  // Aircraft Seat Map Configuration (Rows 10-18)
  const seatRows = [
    { row: 10, type: 'business', price: 45, label: 'Biznes Klass' },
    { row: 11, type: 'business', price: 45, label: 'Biznes Klass' },
    { row: 12, type: 'extra', price: 15, label: 'Extra Legroom (Favqulodda Chiqish)' },
    { row: 14, type: 'standard', price: 0, label: 'Standart Qator' },
    { row: 15, type: 'standard', price: 0, label: 'Standart Qator' },
    { row: 16, type: 'standard', price: 0, label: 'Standart Qator' },
    { row: 17, type: 'standard', price: 0, label: 'Standart Qator' },
  ];

  const occupiedSeats = ['10A', '10C', '11D', '12B', '14C', '15A', '16F', '17B'];

  const handleSelectSeat = (seatId: string, extraCost: number) => {
    if (occupiedSeats.includes(seatId)) return;
    setSelectedSeat(seatId);
    setSeatExtraCost(extraCost);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Search Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        {/* Ambient Top Light */}
        <div className="absolute top-0 right-0 w-64 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <Plane className="w-5 h-5 -rotate-45" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white tracking-tight">Arzon Aviachiptalar Tizimi</h2>
              <p className="text-[11px] text-slate-400">Dunyo aviakompaniyalaridan eng hamyonbop narxlar</p>
            </div>
          </div>

          {/* AI Advisor Button */}
          <button
            id="btn-open-ai-flight-advisor"
            onClick={() => setShowAiAdvisor(true)}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-amber-400/20 to-amber-500/10 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="hidden sm:inline">AI Parvoz Maslahatchisi</span>
            <span className="sm:hidden">AI Tahlil</span>
          </button>
        </div>

        {/* Trip Type Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-2xl border border-slate-800/80 w-fit mb-4">
          <button
            id="btn-trip-oneway"
            onClick={() => setTripType('oneway')}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
              tripType === 'oneway' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Bir tomonga
          </button>
          <button
            id="btn-trip-roundtrip"
            onClick={() => setTripType('roundtrip')}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
              tripType === 'roundtrip' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Borish-qaytish
          </button>
          <button
            id="btn-trip-multicity"
            onClick={() => setTripType('multicity')}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
              tripType === 'multicity' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ko'p shaharlik
          </button>
        </div>

        {/* Origin & Destination inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 relative mb-3">
          {/* Origin */}
          <div className="sm:col-span-5 bg-slate-950/90 border border-slate-800/90 rounded-2xl p-3 flex items-center justify-between hover:border-amber-500/40 transition-all">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Qayerdan</span>
                <select
                  id="select-origin-airport"
                  value={originCity}
                  onChange={(e) => setOriginCity(e.target.value)}
                  className="bg-transparent font-extrabold text-white text-xs sm:text-sm focus:outline-none cursor-pointer"
                >
                  {originOptions.map((orig) => (
                    <option key={orig.code} value={orig.label} className="bg-slate-900 text-white">
                      🇺🇿 {orig.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <span className="text-[10px] font-black bg-slate-800/80 text-amber-400 px-2 py-1 rounded-lg border border-slate-700">
              {originCity.split('(')[1]?.replace(')', '') || 'TAS'}
            </span>
          </div>

          {/* Swap Airport Button */}
          <div className="sm:col-span-2 flex items-center justify-center -my-2 sm:my-0 z-10">
            <button
              id="btn-swap-airports"
              onClick={handleSwapAirports}
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-700 flex items-center justify-center transition-all shadow-lg active:rotate-180 duration-300"
              title="Yo'nalishni almashtirish"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Destination */}
          <div className="sm:col-span-5 bg-slate-950/90 border border-slate-800/90 rounded-2xl p-3 flex items-center justify-between hover:border-emerald-500/40 transition-all">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Qayerga</span>
                <select
                  id="select-destination-country"
                  value={selectedToCountry}
                  onChange={(e) => setSelectedToCountry(e.target.value)}
                  className="bg-transparent font-extrabold text-white text-xs sm:text-sm focus:outline-none cursor-pointer max-w-[170px] sm:max-w-none truncate"
                >
                  {destinationList.map((dest) => (
                    <option key={dest.value} value={dest.value} className="bg-slate-900 text-white">
                      {dest.flag} {dest.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <span className="text-[10px] font-black bg-emerald-950/60 text-emerald-300 px-2 py-1 rounded-lg border border-emerald-800/60">
              {selectedToCountry === 'all' ? 'BARCHA' : 'TANLANGAN'}
            </span>
          </div>
        </div>

        {/* Dates & Passengers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
          {/* Departure Date */}
          <div className="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-3 flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="flex-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Ketish Sanasi</span>
              <input
                id="input-departure-date"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none w-full cursor-pointer"
              />
            </div>
          </div>

          {/* Return Date (if roundtrip) */}
          <div className={`bg-slate-950/90 border border-slate-800/90 rounded-2xl p-3 flex items-center gap-2.5 ${
            tripType === 'oneway' ? 'opacity-50' : ''
          }`}>
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <div className="flex-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Qaytish Sanasi</span>
              <input
                id="input-return-date"
                type="date"
                disabled={tripType === 'oneway'}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none w-full cursor-pointer disabled:cursor-not-allowed"
              />
            </div>
          </div>

          {/* Passengers & Class Dropdown Trigger */}
          <div className="relative">
            <button
              id="btn-passengers-modal"
              onClick={() => setPassengerDropdownOpen(!passengerDropdownOpen)}
              className="w-full bg-slate-950/90 border border-slate-800/90 rounded-2xl p-3 flex items-center justify-between text-left hover:border-slate-700 transition-all"
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Yo'lovchilar & Klass</span>
                  <span className="text-xs font-bold text-white">
                    {adultsCount + childrenCount} Yo'lovchi, {cabinClass === 'economy' ? 'Ekonom' : 'Biznes'}
                  </span>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {/* Passenger Selector Popover */}
            {passengerDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl z-50 animate-in fade-in zoom-in-95 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-white">Yo'lovchilar Tarkibi</span>
                  <button 
                    onClick={() => setPassengerDropdownOpen(false)}
                    className="text-slate-400 hover:text-white p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Kattalar</span>
                    <span className="text-[10px] text-slate-400">12 yoshdan katta</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setAdultsCount(Math.max(1, adultsCount - 1))}
                      className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center hover:bg-slate-700"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{adultsCount}</span>
                    <button
                      onClick={() => setAdultsCount(Math.min(9, adultsCount + 1))}
                      className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-bold flex items-center justify-center hover:bg-amber-400"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Bolalar</span>
                    <span className="text-[10px] text-slate-400">2 - 11 yosh (-25% chegirma)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                      className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center hover:bg-slate-700"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{childrenCount}</span>
                    <button
                      onClick={() => setChildrenCount(Math.min(6, childrenCount + 1))}
                      className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-bold flex items-center justify-center hover:bg-amber-400"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Cabin Class Radio */}
                <div className="pt-2 border-t border-slate-800 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-300 block">Xizmat Ko'rsatish Klassi</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCabinClass('economy')}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                        cabinClass === 'economy'
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      Ekonom Klass
                    </button>
                    <button
                      onClick={() => setCabinClass('business')}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                        cabinClass === 'business'
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      Biznes Klass
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setPassengerDropdownOpen(false)}
                  className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-md"
                >
                  Tasdiqlash
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Flexible 7-Day Low-Fare Calendar Ribbon */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
              Moslashuvchan Sanalar Bo'yicha Eng Arzon Narxlar:
            </span>
            <span className="text-[10px] text-amber-400 font-medium">Jonli Narxlar Grafigi</span>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {flexibleDates.map((item) => (
              <button
                key={item.date}
                onClick={() => setActiveCalendarDate(item.date)}
                className={`flex-1 min-w-[70px] py-2 px-1.5 rounded-xl border text-center transition-all ${
                  activeCalendarDate === item.date
                    ? 'bg-gradient-to-b from-amber-500/30 to-amber-500/10 border-amber-400 text-white shadow-md ring-1 ring-amber-400'
                    : 'bg-slate-950/70 border-slate-800/80 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span className="text-[9px] block text-slate-400">{item.day}</span>
                <span className="text-[11px] font-bold block">{item.date}</span>
                <span className={`text-xs font-black block mt-0.5 ${item.isCheapest ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {formatPrice(item.price)}
                </span>
                {item.isCheapest && (
                  <span className="text-[8px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 px-1 rounded-sm">
                    ENG ARZON
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Filter & Sort Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {/* Direct only quick toggle */}
            <button
              id="btn-quick-filter-direct"
              onClick={() => setStopsFilter(stopsFilter === 'direct' ? 'all' : 'direct')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all flex items-center gap-1.5 shrink-0 ${
                stopsFilter === 'direct'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <span>To'g'ridan-to'g'ri (Tranzitsiz)</span>
            </button>

            {/* Baggage Included quick toggle */}
            <button
              id="btn-quick-filter-baggage"
              onClick={() => setBaggageOnly(!baggageOnly)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all flex items-center gap-1.5 shrink-0 ${
                baggageOnly
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <Luggage className="w-3.5 h-3.5" />
              <span>Bagaj Kiritilgan</span>
            </button>

            {/* Advanced Filters Button */}
            <button
              id="btn-toggle-advanced-filters"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all flex items-center gap-1.5 shrink-0 ${
                showAdvancedFilters
                  ? 'bg-slate-800 text-amber-400 border-amber-500/50'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filtrlar</span>
            </button>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              id="select-sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1 text-xs font-bold text-amber-400 focus:outline-none cursor-pointer"
            >
              <option value="cheapest">Eng arzon narx</option>
              <option value="discount">Katta chegirmalar</option>
              <option value="fastest">Eng qisqa vaqt</option>
              <option value="recommended">Tavsiya etilgan</option>
            </select>
          </div>
        </div>

        {/* Expanded Advanced Filters Panel */}
        {showAdvancedFilters && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 bg-slate-950/90 rounded-2xl p-3 space-y-3 animate-in fade-in slide-in-from-top-2">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {/* Airline Filter */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Aviakompaniya:</label>
                <select
                  value={selectedAirline}
                  onChange={(e) => setSelectedAirline(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2 text-xs font-bold text-white focus:outline-none"
                >
                  {airlinesList.map((a) => (
                    <option key={a.value} value={a.value}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Departure Time of Day Filter */}
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Uchish Vaqti:</label>
                <select
                  value={departureTimeFilter}
                  onChange={(e) => setDepartureTimeFilter(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2 text-xs font-bold text-white focus:outline-none"
                >
                  <option value="all">Barcha vaqtlar (24 soat)</option>
                  <option value="morning">Ertalabki reyslar (05:00 - 12:00)</option>
                  <option value="afternoon">Kunduzgi reyslar (12:00 - 18:00)</option>
                  <option value="evening">Kechki va tungi reyslar (18:00 - 05:00)</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[11px] font-bold text-slate-400">Maksimal Narx:</label>
                  <span className="text-xs font-extrabold text-amber-400">{formatPrice(maxPriceFilter)}</span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={1000}
                  step={10}
                  value={maxPriceFilter}
                  onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1 text-xs">
        <span className="font-bold text-slate-300">
          Topilgan reyslar soni: <span className="text-amber-400 font-extrabold">{filteredFlights.length} ta</span>
        </span>
        <span className="text-[11px] text-slate-400 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          Narxlar rasmiy aviakompaniyalar bilan sinxronlangan
        </span>
      </div>

      {/* Flight Cards List */}
      <div className="space-y-3">
        {filteredFlights.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-8 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500">
              <Plane className="w-7 h-7 rotate-45" />
            </div>
            <h3 className="text-sm font-bold text-white">Tanlangan parametrlar bo'yicha reys topilmadi</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Iltimos, filtrlarni (narx, tranzit yoki aviakompaniya) o'zgartirib ko'ring yoki boshqa sanani tanlang.
            </p>
            <button
              onClick={() => {
                setSelectedToCountry('all');
                setSelectedAirline('all');
                setMaxPriceFilter(800);
                setStopsFilter('all');
                setDepartureTimeFilter('all');
                setBaggageOnly(false);
              }}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl transition-all"
            >
              Barcha Filtrlarni Bekor Qilish
            </button>
          </div>
        ) : (
          filteredFlights.map((flight) => (
            <div
              key={flight.id}
              className="bg-slate-900/85 hover:bg-slate-900 border border-slate-800/90 hover:border-amber-500/40 rounded-3xl p-4 shadow-xl backdrop-blur-md transition-all group relative overflow-hidden"
            >
              {/* Highlight ribbon if cheapest or high discount */}
              {(flight.isCheapest || (flight.discountPercentage && flight.discountPercentage >= 30)) && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-amber-600 text-slate-950 text-[10px] font-black uppercase px-3 py-0.5 rounded-bl-xl shadow-md flex items-center gap-1">
                  <Flame className="w-3 h-3 fill-slate-950" />
                  {flight.isCheapest ? 'ENG ARZON TAKLIF' : `${flight.discountPercentage}% CHEGIRMA`}
                </div>
              )}

              {/* Card Header: Airline & Badges */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/70 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-base shadow-sm">
                    {flight.airlineLogo}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-xs sm:text-sm group-hover:text-amber-400 transition-colors">
                      {flight.airline}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                      <span>Reys: <strong className="text-slate-300">{flight.flightNumber}</strong></span>
                      <span>•</span>
                      <span>{flight.aircraft}</span>
                    </div>
                  </div>
                </div>

                {/* Seats Left Alert */}
                {flight.availableSeats <= 6 && (
                  <span className="text-[10px] font-bold text-rose-400 bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded-md animate-pulse">
                    Faqat {flight.availableSeats} ta joy qoldi!
                  </span>
                )}
              </div>

              {/* Flight Timeline Grid */}
              <div className="grid grid-cols-12 items-center gap-2 my-2">
                {/* Departure */}
                <div className="col-span-4 text-left">
                  <span className="text-base sm:text-lg font-black text-white block tracking-tight">
                    {flight.departureTime}
                  </span>
                  <span className="text-xs font-bold text-amber-400 block">{flight.fromCode}</span>
                  <span className="text-[11px] text-slate-400 truncate block">{flight.fromCity}</span>
                </div>

                {/* Duration & Route Visualizer */}
                <div className="col-span-4 flex flex-col items-center justify-center text-center px-1">
                  <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {flight.duration}
                  </span>
                  
                  <div className="w-full relative flex items-center justify-center my-0.5">
                    <div className="w-full h-[2px] bg-gradient-to-r from-amber-500 via-slate-600 to-emerald-500" />
                    <div className="absolute p-1 bg-slate-900 rounded-full border border-slate-700 text-amber-400">
                      <Plane className="w-3 h-3 rotate-45" />
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold mt-1 px-1.5 py-0.2 rounded ${
                    flight.isDirect 
                      ? 'text-emerald-400 bg-emerald-950/50' 
                      : 'text-amber-300 bg-amber-950/50'
                  }`}>
                    {flight.isDirect ? 'To\'g\'ridan-to\'g\'ri' : flight.stopDetails || `${flight.stops} ta tranzit`}
                  </span>
                </div>

                {/* Arrival */}
                <div className="col-span-4 text-right">
                  <span className="text-base sm:text-lg font-black text-white block tracking-tight">
                    {flight.arrivalTime}
                  </span>
                  <span className="text-xs font-bold text-emerald-400 block">{flight.toCode}</span>
                  <span className="text-[11px] text-slate-400 truncate block">{flight.toCity}</span>
                </div>
              </div>

              {/* Amenities & Baggage Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 py-2 px-3 bg-slate-950/60 rounded-2xl border border-slate-800/60 my-3 text-[11px]">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-amber-400" />
                    <strong>{flight.baggage}</strong>
                  </span>
                  {flight.mealIncluded && (
                    <span className="hidden sm:flex items-center gap-1 text-slate-400">
                      <Utensils className="w-3 h-3 text-emerald-400" />
                      <span>Issiq taom</span>
                    </span>
                  )}
                  {flight.wifiAvailable && (
                    <span className="hidden sm:flex items-center gap-1 text-slate-400">
                      <Wifi className="w-3 h-3 text-cyan-400" />
                      <span>Wi-Fi</span>
                    </span>
                  )}
                </div>

                <div className="text-[10px] text-slate-400">
                  {flight.refundable ? (
                    <span className="text-emerald-400 font-semibold">✓ Qaytariladigan chipta</span>
                  ) : (
                    <span className="text-slate-500">Qaytarilmaydigan tarif</span>
                  )}
                </div>
              </div>

              {/* Footer: Pricing & Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-lg sm:text-xl font-black text-amber-400 tracking-tight font-mono">
                      {formatPrice(flight.price)}
                    </span>
                    {flight.originalPrice && flight.originalPrice > flight.price && (
                      <span className="text-xs text-slate-500 line-through font-mono">
                        {formatPrice(flight.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 block font-medium mt-0.5 break-words">
                    Barcha soliqlar va yig'imlar kiritilgan
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    id={`btn-details-${flight.id}`}
                    onClick={() => setDetailFlight(flight)}
                    className="px-3 py-2 text-xs font-bold text-slate-300 bg-slate-800/80 hover:bg-slate-800 rounded-xl border border-slate-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Batafsil
                  </button>

                  <button
                    id={`btn-book-${flight.id}`}
                    onClick={() => handleStartBooking(flight)}
                    className="px-4 py-2 text-xs font-extrabold text-slate-950 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 hover:from-amber-400 hover:to-amber-200 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Bron Qilish</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* FLIGHT DETAIL MODAL */}
      {detailFlight && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-3 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  {detailFlight.airlineLogo}
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-sm">{detailFlight.airline}</h3>
                  <p className="text-[10px] text-slate-400">Reys: {detailFlight.flightNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setDetailFlight(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Itinerary Details */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-400 block">Ketish:</span>
                  <span className="font-extrabold text-white text-sm">{detailFlight.departureTime}</span>
                  <span className="text-amber-400 font-bold block">{detailFlight.fromCity} ({detailFlight.fromCode})</span>
                </div>
                <div className="text-center px-2">
                  <span className="text-[10px] text-slate-400 block">{detailFlight.duration}</span>
                  <Plane className="w-4 h-4 text-amber-400 mx-auto rotate-90 my-1" />
                  <span className="text-[10px] font-bold text-emerald-400">
                    {detailFlight.isDirect ? 'To\'g\'ridan-to\'g\'ri' : detailFlight.stopDetails}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Qo'nish:</span>
                  <span className="font-extrabold text-white text-sm">{detailFlight.arrivalTime}</span>
                  <span className="text-emerald-400 font-bold block">{detailFlight.toCity} ({detailFlight.toCode})</span>
                </div>
              </div>
            </div>

            {/* Aircraft & Service Specs */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Layner Modeli</span>
                <span className="font-bold text-white">{detailFlight.aircraft}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Bagaj Me'yori</span>
                <span className="font-bold text-amber-400">{detailFlight.baggage}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Ovqatlanish</span>
                <span className="font-bold text-white">{detailFlight.mealIncluded ? 'Issiq Taom Kiritilgan' : 'Xarid qilish mumkin'}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Xavfsizlik & Shifrlash</span>
                <span className="font-bold text-emerald-400">256-bit AES Shifrlangan</span>
              </div>
            </div>

            {/* Price & Book Button */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 block">Yakuniy Narx</span>
                <span className="text-lg font-black text-amber-400">{formatPrice(detailFlight.price)}</span>
              </div>
              <button
                onClick={() => {
                  const f = detailFlight;
                  setDetailFlight(null);
                  handleStartBooking(f);
                }}
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all"
              >
                Bron Qilishga O'tish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MULTI-STEP BOOKING & CHECKOUT MODAL */}
      {bookingFlight && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-lg z-50 flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg p-4 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header & Progress Indicator */}
            <div className="border-b border-slate-800 pb-3">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                    <Plane className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm">Xavfsiz Aviachipta Xaridi</h3>
                    <p className="text-[10px] text-slate-400">
                      {bookingFlight.fromCity} ➔ {bookingFlight.toCity} ({bookingFlight.flightNumber})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setBookingFlight(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Stepper bar */}
              <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-bold">
                <div className={`py-1 rounded-lg border ${
                  bookingStep >= 1 ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-500 border-slate-800'
                }`}>
                  1. Yo'lovchi
                </div>
                <div className={`py-1 rounded-lg border ${
                  bookingStep >= 2 ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-500 border-slate-800'
                }`}>
                  2. O'rindiq
                </div>
                <div className={`py-1 rounded-lg border ${
                  bookingStep >= 3 ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-500 border-slate-800'
                }`}>
                  3. Xizmatlar
                </div>
                <div className={`py-1 rounded-lg border ${
                  bookingStep >= 4 ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-950 text-slate-500 border-slate-800'
                }`}>
                  4. To'lov
                </div>
              </div>
            </div>

            {/* STEP 1: PASSENGER INFORMATION */}
            {bookingStep === 1 && (
              <div className="space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    Yo'lovchi Pasport Ma'lumotlari (Xalqaro format)
                  </h4>
                  <span className="text-[10px] text-emerald-400 font-semibold">256-bit Shifrlangan</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Ism (Lotincha):</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="ANVAR"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold uppercase focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Familiya (Lotincha):</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="RAHIMOV"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold uppercase focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Xorijiy Pasport Seriya & Raqami:</label>
                    <input
                      type="text"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value)}
                      placeholder="FA 1849821"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold uppercase focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Pasport Amal Qilish Muddati:</label>
                    <input
                      type="date"
                      value={passportExpiry}
                      onChange={(e) => setPassportExpiry(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold focus:border-amber-500 focus:outline-none cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Tug'ilgan Sana:</label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold focus:border-amber-500 focus:outline-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Fuqaroligi:</label>
                    <select
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold focus:border-amber-500 focus:outline-none"
                    >
                      <option value="O'zbekiston">🇺🇿 O'zbekiston</option>
                      <option value="Qozog'iston">🇰🇿 Qozog'iston</option>
                      <option value="Turkiya">🇹🇷 Turkiya</option>
                      <option value="Boshqa">🌍 Boshqa</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Telefon Raqam (SMS xabarnoma uchun):</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">E-pochta (E-Chipta yuboriladi):</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="anvar@example.com"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  id="btn-step1-next"
                  onClick={() => setBookingStep(2)}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Keyingi Bosqich: O'rindiq Tanlash</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* STEP 2: INTERACTIVE SEAT SELECTION */}
            {bookingStep === 2 && (
              <div className="space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Armchair className="w-3.5 h-3.5 text-amber-400" />
                    Samolyot Salonida Joy Tanlash
                  </h4>
                  <span className="text-[11px] font-bold text-amber-400">
                    Tanlangan: <strong className="text-white">{selectedSeat}</strong> (+{formatPrice(seatExtraCost)})
                  </span>
                </div>

                {/* Seat Map Legend */}
                <div className="flex items-center justify-between px-2 py-1.5 bg-slate-950 rounded-xl text-[10px] border border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded bg-slate-800 border border-slate-700" />
                    <span>Bo'sh</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded bg-amber-500 text-slate-950 font-black" />
                    <span>Tanlangan</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded bg-rose-950/60 border border-rose-800/60" />
                    <span>Band</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded bg-indigo-950 border border-indigo-500" />
                    <span>Extra Legroom</span>
                  </div>
                </div>

                {/* 2D Airplane Cabin Matrix */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="text-center text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">
                    ✈️ Samolyotning Bosh Qismi (Kokpit)
                  </div>

                  {/* Seat columns header */}
                  <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 pb-1">
                    <span>A (Deraza)</span>
                    <span>B</span>
                    <span>C</span>
                    <span className="text-slate-600 font-normal">Yo'lak</span>
                    <span>D</span>
                    <span>E</span>
                    <span>F (Deraza)</span>
                  </div>

                  {/* Seat Rows Loop */}
                  {seatRows.map((rowObj) => {
                    const letters = ['A', 'B', 'C', 'AISLE', 'D', 'E', 'F'];
                    return (
                      <div key={rowObj.row} className="grid grid-cols-7 gap-1 items-center">
                        {letters.map((col, idx) => {
                          if (col === 'AISLE') {
                            return (
                              <span key={idx} className="text-[10px] text-center font-bold text-slate-500">
                                {rowObj.row}
                              </span>
                            );
                          }
                          const seatId = `${rowObj.row}${col}`;
                          const isOccupied = occupiedSeats.includes(seatId);
                          const isSelected = selectedSeat === seatId;

                          return (
                            <button
                              key={seatId}
                              disabled={isOccupied}
                              onClick={() => handleSelectSeat(seatId, rowObj.price)}
                              className={`h-8 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
                                isSelected
                                  ? 'bg-amber-500 text-slate-950 ring-2 ring-white scale-105 shadow-md'
                                  : isOccupied
                                  ? 'bg-slate-900/60 text-slate-600 border border-slate-800 cursor-not-allowed'
                                  : rowObj.type === 'business'
                                  ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60 hover:border-amber-400'
                                  : rowObj.type === 'extra'
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60 hover:border-amber-400'
                                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
                              }`}
                            >
                              {isOccupied ? '✕' : col}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setBookingStep(1)}
                    className="w-1/3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Orqaga
                  </button>
                  <button
                    id="btn-step2-next"
                    onClick={() => setBookingStep(3)}
                    className="w-2/3 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg"
                  >
                    Davom Etish (Qo'shimcha Xizmatlar)
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: EXTRAS & ADD-ONS */}
            {bookingStep === 3 && (
              <div className="space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Sayohatni Qulaylashtiruvchi Qo'shimcha Xizmatlar
                  </h4>
                </div>

                {/* Extra baggage toggle */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <Luggage className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">+10 kg Qo'shimcha Bagaj</span>
                      <span className="text-[10px] text-slate-400">Xaridlar va suvenirlar uchun qulay</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-amber-400">+{formatPrice(25)}</span>
                    <input
                      type="checkbox"
                      checked={extraBaggage}
                      onChange={(e) => setExtraBaggage(e.target.checked)}
                      className="w-4 h-4 accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* In-Flight Meal Selector */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                        <Utensils className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">Maxsus Parvoz Taomi</span>
                        <span className="text-[10px] text-slate-400">Issiq va sara taomlar to'plami</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400">Bepul (Kiritilgan)</span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    <button
                      onClick={() => setSpecialMeal('halal')}
                      className={`py-1.5 px-2 rounded-xl text-[10px] font-bold border transition-all ${
                        specialMeal === 'halal' ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      🍗 Milliy Halol Taom
                    </button>
                    <button
                      onClick={() => setSpecialMeal('standard')}
                      className={`py-1.5 px-2 rounded-xl text-[10px] font-bold border transition-all ${
                        specialMeal === 'standard' ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      🥩 Standart Menyu
                    </button>
                    <button
                      onClick={() => setSpecialMeal('vegan')}
                      className={`py-1.5 px-2 rounded-xl text-[10px] font-bold border transition-all ${
                        specialMeal === 'vegan' ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      🥗 Vegetarian
                    </button>
                  </div>
                </div>

                {/* Travel Insurance */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Xalqaro Tibbiy Sug'urta ($100,000)</span>
                      <span className="text-[10px] text-slate-400">Parvoz bekor bo'lishi va tibbiy yordamni qoplaydi</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-amber-400">+{formatPrice(12)}</span>
                    <input
                      type="checkbox"
                      checked={travelInsurance}
                      onChange={(e) => setTravelInsurance(e.target.checked)}
                      className="w-4 h-4 accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* SMS flight status alert */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">SMS & Telegram Reys Xabarlari</span>
                      <span className="text-[10px] text-slate-400">Terminal, darvoza (Gate) va kechikishlar haqida tezkor xabar</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-amber-400">+{formatPrice(2)}</span>
                    <input
                      type="checkbox"
                      checked={smsNotification}
                      onChange={(e) => setSmsNotification(e.target.checked)}
                      className="w-4 h-4 accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setBookingStep(2)}
                    className="w-1/3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Orqaga
                  </button>
                  <button
                    id="btn-step3-next"
                    onClick={() => setBookingStep(4)}
                    className="w-2/3 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg"
                  >
                    Xavfsiz To'lovga O'tish ({formatPrice(calculateTotalPrice())})
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: ULTRA-SECURE PAYMENT & 3D-SECURE VERIFICATION */}
            {bookingStep === 4 && (
              <div className="space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-xs font-bold text-white">256-bit AES Shifrlangan Xavfsiz To'lov</h4>
                  </div>
                  <span className="text-[10px] font-black bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    PCI-DSS Level 1
                  </span>
                </div>

                {/* Total Summary banner */}
                <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl p-3 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Jami To'lov Miqdori</span>
                    <span className="text-lg font-black text-amber-400">{formatPrice(calculateTotalPrice())}</span>
                  </div>
                  <div className="text-right text-[10px] text-slate-300">
                    <span>1 ta Chipta + O'rindiq ({selectedSeat})</span>
                    <span className="block text-emerald-400 font-bold">0% Komissiya</span>
                  </div>
                </div>

                {/* Payment Method Selector Tabs */}
                <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
                  <button
                    onClick={() => setPaymentMethod('uzcard')}
                    className={`py-2 px-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'uzcard'
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Uzcard / Humo</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('visa')}
                    className={`py-2 px-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'visa'
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Visa / Master</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('payme')}
                    className={`py-2 px-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'payme'
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    <span>Payme / Click</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('applepay')}
                    className={`py-2 px-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'applepay'
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Apple / Google Pay</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('uzumnasiya')}
                    className={`col-span-2 py-2 px-1.5 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                      paymentMethod === 'uzumnasiya'
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Tag className="w-4 h-4" />
                    <span>Bo'lib To'lash (Uzum Nasiya 0-0-6 / 0-0-12)</span>
                  </button>
                </div>

                {/* CARD FORM */}
                {(paymentMethod === 'uzcard' || paymentMethod === 'visa') && !smsStepActive && (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 animate-in fade-in">
                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1">Karta Raqami (16 xonali):</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="8600 0000 0000 0000"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-mono font-bold tracking-widest focus:border-amber-500 focus:outline-none"
                        />
                        <CreditCard className="w-4 h-4 text-amber-400 absolute right-3 top-3" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-1">Amal Qilish Muddati:</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold font-mono focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-1">CVV / CVC Kripto-kodi:</label>
                        <input
                          type="password"
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold font-mono focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1">Karta Egasi Ismi:</label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="ANVAR RAHIMOV"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white font-bold uppercase focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* UZUM NASIYA INSTALLMENT FORM */}
                {paymentMethod === 'uzumnasiya' && !smsStepActive && (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-3 animate-in fade-in">
                    <span className="text-xs font-bold text-white block">0% Ustama bilan Bo'lib To'lash Rejasi:</span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { months: '3', text: '3 oyga', perMonth: Math.round(calculateTotalPrice() / 3) },
                        { months: '6', text: '6 oyga (0-0-6)', perMonth: Math.round(calculateTotalPrice() / 6) },
                        { months: '12', text: '12 oyga (0-0-12)', perMonth: Math.round(calculateTotalPrice() / 12) },
                      ].map((plan) => (
                        <button
                          key={plan.months}
                          onClick={() => setInstallmentPlan(plan.months as any)}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            installmentPlan === plan.months
                              ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                              : 'bg-slate-900 text-slate-300 border-slate-800'
                          }`}
                        >
                          <span className="text-xs block font-extrabold">{plan.text}</span>
                          <span className="text-[10px] block opacity-80 mt-1">Oyiga {formatPrice(plan.perMonth)}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-400">
                      Hech qanday boshlang'ich to'lovsiz, pasportingiz orqali 1 daqiqada tasdiqlanadi.
                    </p>
                  </div>
                )}

                {/* FAST WALLETS INFO */}
                {(paymentMethod === 'payme' || paymentMethod === 'click' || paymentMethod === 'applepay') && !smsStepActive && (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-center space-y-2 animate-in fade-in">
                    <Zap className="w-6 h-6 text-amber-400 mx-auto animate-bounce" />
                    <span className="text-xs font-bold text-white block">
                      {paymentMethod === 'applepay' ? 'Apple Pay / Google Pay' : 'Payme / Click 1-bosqichli to\'lov'}
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Tugmani bosishingiz bilan biometrik identifikatsiya (Face ID) orqali to'lov tasdiqlanadi.
                    </p>
                  </div>
                )}

                {/* 3D SECURE SMS CONFIRMATION DIALOG */}
                {smsStepActive && !paymentSuccess && (
                  <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-amber-500/50 rounded-2xl p-4 space-y-3 animate-in zoom-in-95">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <div>
                          <span className="text-xs font-extrabold text-white block">Bank 3D-Secure Tasdiqlash</span>
                          <span className="text-[10px] text-slate-400">SMS orqali kelgan 6 xonali kodni kiriting</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-amber-400">{smsTimer}s</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 block mb-1">
                        +998 90 *** ** 67 raqamiga yuborilgan kod:
                      </span>
                      <input
                        type="text"
                        maxLength={6}
                        value={smsCode}
                        onChange={(e) => setSmsCode(e.target.value)}
                        placeholder="748291"
                        className="w-48 text-center bg-slate-900 border border-amber-500/50 rounded-xl py-2 text-base font-mono font-black text-amber-400 tracking-widest focus:outline-none"
                      />
                      <span className="text-[9px] text-slate-500 block mt-1">(Test uchun istalgan 6 ta raqam kiriting)</span>
                    </div>

                    <button
                      id="btn-confirm-sms-code"
                      onClick={handleVerifySmsAndComplete}
                      disabled={isProcessingPayment}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      {isProcessingPayment ? (
                        <span>To'lov Shifrlanmoqda va Tasdiqlanmoqda...</span>
                      ) : (
                        <span>Kodni Tasdiqlash va E-Chiptani Olish</span>
                      )}
                    </button>
                  </div>
                )}

                {/* Default Trigger Button (before SMS step) */}
                {!smsStepActive && (
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setBookingStep(3)}
                      className="w-1/3 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                    >
                      Orqaga
                    </button>
                    <button
                      id="btn-proceed-to-payment"
                      onClick={handleTriggerPayment}
                      disabled={isProcessingPayment}
                      className="w-2/3 py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 hover:from-amber-400 hover:to-amber-200 text-slate-950 font-black text-xs rounded-xl shadow-xl shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      {isProcessingPayment ? (
                        <span>Xavfsiz Kanal Bog'lanmoqda...</span>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>Xavfsiz To'lash ({formatPrice(calculateTotalPrice())})</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* STEP 5: BOARDING PASS & E-TICKET CONFIRMATION */}
            {bookingStep === 5 && confirmedBookingData && (
              <div className="space-y-4 animate-in zoom-in-95 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div>
                  <h3 className="text-base font-black text-white">Tabriklaymiz! To'lov Muvaffaqiyatli O'tdi</h3>
                  <p className="text-xs text-emerald-400 font-semibold">
                    Rasmiy E-Chipta va Bort Taloni Generatsiya Qilindi
                  </p>
                </div>

                {/* Boarding Pass Ticket Component */}
                <div className="bg-slate-950 border border-amber-500/40 rounded-3xl p-4 text-left shadow-2xl relative overflow-hidden space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-black text-amber-400">{bookingFlight.airlineLogo}</span>
                      <div>
                        <span className="font-extrabold text-white text-xs block">{bookingFlight.airline}</span>
                        <span className="text-[9px] text-slate-400">Elektron Bort Taloni (Boarding Pass)</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block">PNR Bron Kodi:</span>
                      <span className="text-xs font-mono font-black text-amber-400">{confirmedBookingData.pnr}</span>
                    </div>
                  </div>

                  {/* Route & Times */}
                  <div className="grid grid-cols-3 items-center text-center py-2 bg-slate-900/80 rounded-2xl p-2 border border-slate-800">
                    <div className="text-left pl-2">
                      <span className="text-[10px] text-slate-400 block">Uchish</span>
                      <span className="text-sm font-black text-white">{bookingFlight.departureTime}</span>
                      <span className="text-xs font-bold text-amber-400">{bookingFlight.fromCode}</span>
                    </div>
                    <div>
                      <Plane className="w-4 h-4 text-amber-400 mx-auto rotate-90 mb-0.5" />
                      <span className="text-[9px] text-slate-400">{bookingFlight.duration}</span>
                    </div>
                    <div className="text-right pr-2">
                      <span className="text-[10px] text-slate-400 block">Qo'nish</span>
                      <span className="text-sm font-black text-white">{bookingFlight.arrivalTime}</span>
                      <span className="text-xs font-bold text-emerald-400">{bookingFlight.toCode}</span>
                    </div>
                  </div>

                  {/* Passenger & Seat Details */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-400 block">Yo'lovchi:</span>
                      <span className="font-extrabold text-white truncate block">{confirmedBookingData.passengerName}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-400 block">Pasport:</span>
                      <span className="font-mono font-bold text-slate-200">{confirmedBookingData.passengerPassport}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-400 block">O'rindiq:</span>
                      <span className="font-black text-amber-400">{confirmedBookingData.seat}</span>
                    </div>
                  </div>

                  {/* QR code and Barcode validation */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center">
                        <QrCode className="w-10 h-10 text-slate-950" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-emerald-400 block">✓ 256-BIT TOKEN TASDIQLANGAN</span>
                        <span className="text-[9px] text-slate-400 block font-mono">HASH: AES256_9FA21D88...</span>
                      </div>
                    </div>

                    <span className="text-[10px] font-black px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      GATE 04 • TERMINAL 2
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => alert("E-Chipta PDF formati qurilmangizga yuklab olindi!")}
                      className="py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all border border-slate-700"
                    >
                      <Download className="w-4 h-4 text-amber-400" />
                      <span>PDF Yuklab Olish</span>
                    </button>

                    <button
                      onClick={() => alert(`Chipta ma'lumotlari ${phone} va ${email} ga yuborildi!`)}
                      className="py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all border border-slate-700"
                    >
                      <Share2 className="w-4 h-4 text-emerald-400" />
                      <span>SMS / Telegram</span>
                    </button>
                  </div>

                  <button
                    id="btn-finish-and-view-bookings"
                    onClick={() => {
                      setBookingFlight(null);
                      setConfirmedBookingData(null);
                    }}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition-all"
                  >
                    Mening Chiptalarim Bo'limiga O'tish
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* AI LOW-FARE FLIGHT ADVISOR MODAL */}
      {showAiAdvisor && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-3 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-sm">AI Arzon Parvozlar Tahlili</h3>
                  <p className="text-[10px] text-slate-400">Sun'iy intellekt tavsiyalari va sirlari</p>
                </div>
              </div>
              <button
                onClick={() => setShowAiAdvisor(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  💡 Eng Arzon Kunda Uchish Sirlari:
                </span>
                <p className="text-[11px] text-slate-400">
                  Statistikaga ko'ra, seshanba va chorshanba kunlari aviachipta narxlari hafta oxiriga nisbatan 20-35% arzonroq bo'ladi.
                </p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="font-bold text-emerald-400 flex items-center gap-1">
                  🌴 Orol Jannatlariga Erta Band Qilish:
                </span>
                <p className="text-[11px] text-slate-400">
                  Maldiv va Bali yo'nalishlarida charter reyslar (Centrum Air, FlyDubai) 30-45 kun oldin xarid qilinganda eng yuqori chegirma beriladi.
                </p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1">
                <span className="font-bold text-cyan-400 flex items-center gap-1">
                  🛡️ 256-bit Shifrlangan Narx Kafolati:
                </span>
                <p className="text-[11px] text-slate-400">
                  SafarX ilovasida chipta sotib olganingizdan keyin narx oshsa ham sizdan qo'shimcha to'lov talab qilinmaydi.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAiAdvisor(false)}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all"
            >
              Tushundim
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
