import React from 'react';
import {
  Plane,
  Building2,
  Globe2,
  ShieldCheck,
  Ticket,
  Sparkles,
  Lock,
  X,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
  bookingsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpenMobile,
  setIsOpenMobile,
  bookingsCount,
}) => {
  const navItems = [
    {
      id: 'flights',
      label: 'Arzon Aviachiptalar',
      icon: Plane,
      badge: '30% chegirma',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    },
    {
      id: 'hotels',
      label: '5★ Lyuks Mehmonxonalar',
      icon: Building2,
      badge: '5 Yulduzli',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    },
    {
      id: 'countries',
      label: 'Davlatlar & Xavfsizlik',
      icon: Globe2,
      badge: 'Viza & Qo\'llanma',
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    },
    {
      id: 'security',
      label: 'Xavfsizlik Markazi',
      icon: ShieldCheck,
      badge: '256-bit AES',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    },
    {
      id: 'bookings',
      label: 'Mening Buyurtmalarim',
      icon: Ticket,
      badge: bookingsCount > 0 ? `${bookingsCount} ta` : undefined,
      badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    },
    {
      id: 'ai-assistant',
      label: 'AI Sayohat Maslahatchi',
      icon: Sparkles,
      badge: 'Gemini',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          id="mobile-nav-backdrop"
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      {/* Main Sidebar Element */}
      <aside
        id="app-sidebar"
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 bg-slate-950/95 lg:bg-slate-950/80 backdrop-blur-xl border-r border-slate-800/80 flex flex-col justify-between p-5 z-50 transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Brand Logo & Name */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-slate-950 font-black text-xl">
                S
              </div>
              <div>
                <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5">
                  <span>SafarX</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-widest">
                    PRO
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400 font-medium">
                  Xavfsiz Sayohat & 5★ Bron
                </p>
              </div>
            </div>

            <button
              id="close-sidebar-mobile-btn"
              onClick={() => setIsOpenMobile(false)}
              className="p-1 text-slate-400 hover:text-white rounded-lg lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpenMobile(false);
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-2xl font-semibold text-xs transition-all flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 font-bold'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-white' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap ml-2 ${
                        isActive
                          ? 'bg-white/20 text-white border-white/30'
                          : item.badgeColor
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Security Trust Widget */}
        <div className="pt-4 border-t border-slate-800/80">
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Lock className="w-4 h-4" />
              <span>256-Bit Xavfsizlik Kafolati</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              Barcha to'lovlar va pasport ma'lumotlari xalqaro shifrlash standartlarida saqlanadi.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
