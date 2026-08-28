export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  fromCity: string;
  fromCode: string;
  toCity: string;
  toCode: string;
  country: string;
  departureDate?: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes?: number;
  isDirect: boolean;
  direct?: boolean;
  stops: number;
  stopCity?: string;
  stopDetails?: string;
  price: number; // in USD
  priceUSD?: number;
  priceUZS?: number;
  originalPrice?: number;
  originalPriceUSD?: number;
  discountPercentage?: number;
  discountPercent?: number;
  availableSeats: number;
  cabinClass: 'economy' | 'business' | 'first' | 'Economy' | 'Business' | 'First' | 'Premium Economy';
  baggage: string;
  aircraft: string;
  rating?: number;
  refundable?: boolean;
  isCheapest?: boolean;
  mealIncluded?: boolean;
  wifiAvailable?: boolean;
  powerOutlet?: boolean;
}

export interface HotelRoom {
  id?: string;
  name: string;
  description?: string;
  size?: string;
  bedType: string;
  maxGuests?: number;
  capacity?: string;
  price: number; // in USD
  pricePerNight?: number;
  pricePerNightUSD?: number;
  pricePerNightUZS?: number;
  view?: string;
  amenities?: string[];
  features?: string[];
  image?: string;
}

export interface Hotel {
  id: string;
  name: string;
  country: string;
  city: string;
  stars: number;
  rating: number;
  reviewsCount: number;
  pricePerNight: number; // in USD
  pricePerNightUSD?: number;
  pricePerNightUZS?: number;
  originalPricePerNight?: number;
  image: string;
  gallery: string[];
  address: string;
  description: string;
  amenities: string[];
  securityBadges?: string[];
  securityBadge?: string;
  rooms?: HotelRoom[];
  roomTypes?: HotelRoom[];
  distanceToAirport?: string;
  distanceToCenter?: string;
  proximityToBeachOrCenter?: string;
  highlights?: string[];
  diningOptions?: string[];
}

export interface CountryInfo {
  id: string;
  name: string;
  englishName?: string;
  localName?: string;
  code?: string;
  flag: string;
  capital: string;
  population?: string;
  currency: string;
  currencySymbol?: string;
  exchangeRateToUZS?: string;
  timeZone?: string;
  language: string;
  visaStatus?: string;
  visaDetails?: string;
  visaPolicy?: {
    visaFree: boolean;
    duration: string;
    requirement: string;
    cost: string;
    electronicVisa: boolean;
  };
  safetyScore?: number;
  safetyVerdict?: string;
  safetyIndex?: number;
  safetyCategory?: string;
  bestTimeToVisit?: string;
  bestSeason?: string;
  climateDesc?: string;
  averageCostPerDay?: string;
  emergencyNumber?: string;
  emergencyNumbers?: {
    police: string;
    ambulance: string;
    embassy: string;
  };
  description: string;
  topAttractions: {
    name?: string;
    title?: string;
    type?: string;
    desc?: string;
    description?: string;
    image: string;
  }[];
  localCultureTips?: string[];
  localDishes?: string[];
  travelTips?: string[];
  securityAdvisory?: string;
  bannerImage: string;
  islandSpecial?: boolean;
}

export interface Booking {
  id: string;
  type: 'flight' | 'hotel';
  bookingDate?: string;
  status: 'Tasdiqlangan' | 'Faol' | 'Tugatilgan' | 'Bekor qilingan' | 'confirmed' | 'active' | 'completed';
  referenceCode?: string;
  bookingCode?: string;
  title: string;
  subtitle: string;
  date?: string;
  dates?: string;
  travelersCount?: number;
  passengerName?: string;
  passengerOrGuestName?: string;
  passengerPassport?: string;
  passengerEmail?: string;
  passengerPhone?: string;
  totalPrice: number; // in USD
  totalUSD?: number;
  totalUZS?: number;
  paymentMethod?: string;
  encryptedToken?: string;
  encryptionHash?: string;
  isSecured?: boolean;
  qrData?: string;
  createdAt?: string;
  details?: any;
  flightDetails?: {
    flightNumber?: string;
    airline?: string;
    fromCode?: string;
    toCode?: string;
    departureTime?: string;
    arrivalTime?: string;
    seatNumber?: string;
    aircraft?: string;
    baggage?: string;
    cabinClass?: string;
  };
  hotelDetails?: {
    hotelName?: string;
    roomType?: string;
    nights?: number;
    checkIn?: string;
    checkOut?: string;
    hotelAddress?: string;
  };
}

export type Currency = 'UZS' | 'USD' | 'EUR';
