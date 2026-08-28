import React, { useState } from 'react';
import { CountryInfo } from '../types';
import { 
  Globe, 
  MapPin, 
  Sun, 
  Coins, 
  Sparkles, 
  UtensilsCrossed, 
  PhoneCall, 
  Compass, 
  Send, 
  Bot, 
  CheckCircle2, 
  Lightbulb, 
  Search 
} from 'lucide-react';

interface CountryGuideProps {
  countries: CountryInfo[];
  onSelectCountryForFlights?: (countryName: string) => void;
  onSelectCountryForHotels?: (countryName: string) => void;
}

export const CountryGuide: React.FC<CountryGuideProps> = ({
  countries,
  onSelectCountryForFlights,
  onSelectCountryForHotels,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo>(countries[0]);
  const [activeTab, setActiveTab] = useState<'info' | 'visa' | 'safety' | 'aiConsultant'>('info');

  // AI Chat states
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const filteredCountries = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.englishName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAskAI = async (customPrompt?: string) => {
    const questionToAsk = customPrompt || aiQuestion;
    if (!questionToAsk.trim()) return;

    setIsLoadingAi(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/country-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryName: selectedCountry.name,
          userQuery: questionToAsk,
        }),
      });

      const data = await res.json();
      if (data.success && data.data) {
        setAiResponse(data.data);
      } else {
        throw new Error(data.error || 'Javob olishda xatolik yuz berdi.');
      }
    } catch (err: any) {
      console.error(err);
      setAiError('AI xizmati bilan bog\'lanishda vaqtinchalik uzilish yuz berdi. Iltimos, qayta urinib ko\'ring.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Dunyo Mamlakatlari Qo'llanmasi</h2>
            <p className="text-[11px] text-slate-300">
              Viza talablari, ob-havo, narx-navo, xavfsizlik va sayyohlik tavsiyalari
            </p>
          </div>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            id="input-search-countries"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mamlakat yoki shahar nomini qidiring (masalan: Maldiv, Dubay, Turkiya)..."
            className="w-full bg-slate-950/80 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Country Select Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {filteredCountries.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setSelectedCountry(c);
              setAiResponse(null);
            }}
            className={`px-3 py-2 rounded-2xl border transition-all flex items-center gap-2 shrink-0 ${
              selectedCountry.id === c.id
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-lg'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <span className="text-base">{c.flag}</span>
            <span className="text-xs">{c.name}</span>
          </button>
        ))}
      </div>

      {/* Active Country Card */}
      <div className="bg-slate-900/90 border border-slate-800/90 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md space-y-4">
        {/* Banner */}
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={selectedCountry.bannerImage}
            alt={selectedCountry.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Flag & Name */}
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl drop-shadow-md">{selectedCountry.flag}</span>
              <div>
                <h3 className="text-lg font-black text-white leading-tight drop-shadow-md">
                  {selectedCountry.name}
                </h3>
                <span className="text-xs text-slate-300 font-medium drop-shadow-md">
                  Poytaxti: {selectedCountry.capital} • Aholisi: {selectedCountry.population}
                </span>
              </div>
            </div>

            <div className="bg-slate-950/80 backdrop-blur-md border border-emerald-500/40 px-2.5 py-1 rounded-xl text-center shadow-lg">
              <span className="text-[10px] text-slate-400 block leading-none">Xavfsizlik</span>
              <span className="text-xs font-black text-emerald-400">{selectedCountry.safetyIndex}/100</span>
            </div>
          </div>
        </div>

        <div className="px-4 pb-4 space-y-4">
          {/* Tabs */}
          <div className="flex bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'info' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
              }`}
            >
              Umumiy
            </button>
            <button
              onClick={() => setActiveTab('visa')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'visa' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
              }`}
            >
              🛂 Viza Qoidalari
            </button>
            <button
              onClick={() => setActiveTab('safety')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'safety' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
              }`}
            >
              🛡️ Xavfsizlik & Aloqa
            </button>
            <button
              onClick={() => setActiveTab('aiConsultant')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 ${
                activeTab === 'aiConsultant' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-amber-400'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              AI Maslahat
            </button>
          </div>

          {/* TAB 1: General Info */}
          {activeTab === 'info' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
                {selectedCountry.description}
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
                    <Sun className="w-4 h-4" />
                    <span>Eng Yaxshi Fasl</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{selectedCountry.bestSeason}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{selectedCountry.climateDesc}</p>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
                    <Coins className="w-4 h-4" />
                    <span>Valyuta & Kurs</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{selectedCountry.currency}</p>
                  <p className="text-[10px] text-emerald-400 mt-1 font-mono font-bold">{selectedCountry.exchangeRateToUZS}</p>
                </div>
              </div>

              {/* Top Attractions */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  Eng Mashhur 3 Ta Maskani
                </h4>
                <div className="space-y-2">
                  {selectedCountry.topAttractions.map((att, idx) => (
                    <div key={idx} className="flex gap-3 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 items-center">
                      <img src={att.image} alt={att.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                      <div>
                        <h5 className="text-xs font-bold text-amber-300">{att.title}</h5>
                        <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{att.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local Dishes */}
              <div className="p-3 bg-slate-950/70 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  Tatib Ko'rish Tavsiya Etiladigan Taomlar
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
                  {selectedCountry.localDishes.map((dish, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="text-amber-400">✦</span>
                      <span>{dish}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Visa Rules */}
          {activeTab === 'visa' && (
            <div className="space-y-3">
              <div className={`p-4 rounded-2xl border ${selectedCountry.visaPolicy.visaFree ? 'bg-emerald-950/40 border-emerald-500/40' : 'bg-amber-950/40 border-amber-500/40'}`}>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={`w-5 h-5 ${selectedCountry.visaPolicy.visaFree ? 'text-emerald-400' : 'text-amber-400'}`} />
                  <h4 className="text-sm font-bold text-white">
                    {selectedCountry.visaPolicy.visaFree ? 'Vizasiz Rejim (O\'zbekiston Fuqarolari Uchun)' : 'Soddalashtirilgan Viza / E-Viza'}
                  </h4>
                </div>
                <div className="mt-2 text-xs text-slate-200 space-y-1.5">
                  <div><strong>Muddati:</strong> {selectedCountry.visaPolicy.duration}</div>
                  <div><strong>Tartibi:</strong> {selectedCountry.visaPolicy.requirement}</div>
                  <div><strong>To'lovi:</strong> <span className="text-emerald-400 font-bold">{selectedCountry.visaPolicy.cost}</span></div>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs space-y-2">
                <h5 className="font-bold text-slate-200 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Viza bo'yicha muhim eslatmalar:
                </h5>
                <ul className="list-disc list-inside space-y-1 text-slate-300 text-[11px] leading-relaxed">
                  <li>Xorijiy pasportingizning amal qilish muddati sayohat tugash sanasidan boshlab kamida 6 oy bo'lishi shart.</li>
                  <li>Mehmonxona vaucheri (SafarX da yaratilgan) va qaytish aviachiptasini pasport nazoratida ko'rsatish talab etilishi mumkin.</li>
                  <li>Tibbiy sayohat sug'urtasini oldindan olib qo'yish tavsiya qilinadi.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 3: Safety & Emergency */}
          {activeTab === 'safety' && (
            <div className="space-y-3">
              <div className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">Xavfsizlik Darajasi</h4>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/40">
                    {selectedCountry.safetyCategory} ({selectedCountry.safetyIndex}/100)
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Ushbu mamlakatda xavfsizlik darajasi xalqaro indeks bo'yicha yuqori baholangan. Sayyohlar uchun qonunlar qat'iy himoya qilinadi.
                </p>
              </div>

              <div className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5" />
                  Favqulodda Yordam Raqamlari
                </h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between p-2 bg-slate-900 rounded-lg">
                    <span className="text-slate-400">Politsiya:</span>
                    <span className="text-white font-mono font-bold">{selectedCountry.emergencyNumbers.police}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-900 rounded-lg">
                    <span className="text-slate-400">Tez Tibbiy Yordam:</span>
                    <span className="text-white font-mono font-bold">{selectedCountry.emergencyNumbers.ambulance}</span>
                  </div>
                  <div className="p-2 bg-slate-900 rounded-lg space-y-0.5">
                    <span className="text-slate-400 block text-[10px]">O'zbekiston Diplomatik Vakolatxonasi:</span>
                    <span className="text-emerald-400 font-mono text-[11px] font-bold">{selectedCountry.emergencyNumbers.embassy}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
                <h5 className="font-bold text-slate-200">Muhim sayohat sirlari:</h5>
                {selectedCountry.travelTips.map((tip, idx) => (
                  <p key={idx}>• {tip}</p>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Gemini AI Travel Consultant */}
          {activeTab === 'aiConsultant' && (
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/30 rounded-2xl p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-amber-400 mb-1">
                  <Bot className="w-4 h-4" />
                  <h4 className="text-xs font-bold text-white">SafarX AI Sayohat Maslahatchisi</h4>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {selectedCountry.name} haqida istalgan savolingizni bering (masalan: arzon byudjet, qonunlar, oilaviy maskanlar yoki taomlar).
                </p>
              </div>

              {/* Quick AI Prompt Pills */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  '1 haftalik byudjet qancha bo\'ladi?',
                  'Eng arzon qachon borsa bo\'ladi?',
                  'Halol taomlar va masjidlar bormi?',
                  'Oilaviy bolalar bilan eng zo\'r joylar?'
                ].map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAiQuestion(prompt);
                      handleAskAI(prompt);
                    }}
                    className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 px-2.5 py-1 rounded-full transition-all"
                  >
                    💡 {prompt}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <input
                  id="input-ai-travel-query"
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                  placeholder={`${selectedCountry.name} bo'yicha savolingizni yozing...`}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
                <button
                  id="btn-send-ai-query"
                  onClick={() => handleAskAI()}
                  disabled={isLoadingAi || !aiQuestion.trim()}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center gap-1"
                >
                  {isLoadingAi ? (
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Error */}
              {aiError && (
                <div className="p-3 bg-rose-950/60 border border-rose-500/40 rounded-xl text-xs text-rose-300">
                  {aiError}
                </div>
              )}

              {/* AI Answer Box */}
              {aiResponse && (
                <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30 text-xs text-slate-200 space-y-2 whitespace-pre-wrap leading-relaxed animate-fade-in shadow-inner">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px] text-amber-400 font-bold">
                    <span>AI MASLAHATCHI JAVOBI ({selectedCountry.name})</span>
                    <span className="text-slate-400 font-normal">256-bit Secure AI</span>
                  </div>
                  {aiResponse}
                </div>
              )}
            </div>
          )}

          {/* Quick Actions to Flights and Hotels */}
          <div className="flex gap-2 pt-2 border-t border-slate-800">
            {onSelectCountryForFlights && (
              <button
                id="btn-country-to-flights"
                onClick={() => onSelectCountryForFlights(selectedCountry.name)}
                className="flex-1 py-2 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <span>✈️ Ushbu Davlatga Chiptalar</span>
              </button>
            )}
            {onSelectCountryForHotels && (
              <button
                id="btn-country-to-hotels"
                onClick={() => onSelectCountryForHotels(selectedCountry.name)}
                className="flex-1 py-2 text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <span>🏨 5★ Mehmonxonalar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
