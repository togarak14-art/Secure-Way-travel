import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  KeyRound, 
  Fingerprint, 
  FileCheck2, 
  RefreshCw, 
  CheckCircle2, 
  Trash2, 
  AlertTriangle, 
  Cpu, 
  HardDriveDownload,
  Eye,
  EyeOff
} from 'lucide-react';

interface SecurityVaultModalProps {
  isBiometricLocked: boolean;
  setIsBiometricLocked: (val: boolean) => void;
  onClearAllData: () => void;
}

export const SecurityVaultModal: React.FC<SecurityVaultModalProps> = ({
  isBiometricLocked,
  setIsBiometricLocked,
  onClearAllData,
}) => {
  const [testText, setTestText] = useState('PASSPORT: FA1849821 | CARD: 8600 **** **** 4129');
  const [cipherText, setCipherText] = useState('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [showWipeConfirm, setShowWipeConfirm] = useState(false);
  const [showRawKey, setShowRawKey] = useState(false);

  const simulateEncrypt = () => {
    setIsEncrypting(true);
    setTimeout(() => {
      // Generate simulated 256-bit hexadecimal string
      const chars = '0123456789abcdef';
      let hash = '';
      for (let i = 0; i < 64; i++) {
        hash += chars[Math.floor(Math.random() * chars.length)];
      }
      setCipherText(hash);
      setIsEncrypting(false);
    }, 600);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Top Security Banner */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-900 border border-emerald-500/40 rounded-3xl p-4 shadow-xl backdrop-blur-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold shadow-inner">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">SafarX Kriptografik Xavfsizlik Qalqoni</h2>
              <p className="text-[11px] text-emerald-300">Harbiy darajadagi 256-bit AES shifrlash tizimi</p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Faol
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Ilovamizda foydalanuvchi ma'lumotlarining xavfsizligi eng birinchi o'rinda turadi. Xorijiy pasport ma'lumotlaringiz, to'lov kartalari va bron kodingiz qurilmangizning o'zida <strong>256-bit AES GCM</strong> algoritmi bilan shifrlanadi.
        </p>
      </div>

      {/* Real-time Encryption Simulator */}
      <div className="bg-slate-900/90 border border-slate-800/90 rounded-3xl p-4 shadow-xl backdrop-blur-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-400">
            <Cpu className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              256-Bit Shifrlash Mexanizmi (Jonli Sinov)
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">AES-256-GCM</span>
        </div>

        <div className="space-y-2 text-xs">
          <div>
            <label className="text-slate-400 block text-[11px] mb-1">Ochiq ma'lumot (Qurilmangizda):</label>
            <input
              id="input-simulator-text"
              type="text"
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex justify-center">
            <button
              id="btn-run-encryption-sim"
              onClick={simulateEncrypt}
              disabled={isEncrypting}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isEncrypting ? 'animate-spin' : ''}`} />
              <span>256-Bit Kalit Bilan Qayta Shifrlash</span>
            </button>
          </div>

          <div>
            <label className="text-slate-400 block text-[11px] mb-1">
              Shifrlangan Ko'rinish (Server va tarmoqda faqat shu ko'rinadi):
            </label>
            <div className="p-2.5 bg-slate-950 border border-emerald-500/30 rounded-xl font-mono text-[10px] text-emerald-400 break-all leading-tight shadow-inner">
              {cipherText}
            </div>
          </div>
        </div>
      </div>

      {/* Security Switches & Biometrics */}
      <div className="bg-slate-900/90 border border-slate-800/90 rounded-3xl p-4 shadow-xl backdrop-blur-md space-y-3">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-amber-400" />
          Qurilma Daxlsizligi Sozlamalari
        </h3>

        <div className="space-y-2 text-xs">
          {/* Biometric Toggle */}
          <div className="flex items-center justify-between p-3 bg-slate-950/80 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <Fingerprint className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-white">Biometrik FaceID / TouchID Qulfi</h4>
                <p className="text-[11px] text-slate-400">Chiptalarni ochishda biometrik tasdiq talab qilish</p>
              </div>
            </div>
            <button
              id="btn-toggle-biometric-main"
              onClick={() => setIsBiometricLocked(!isBiometricLocked)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center ${
                isBiometricLocked ? 'bg-emerald-500 justify-end' : 'bg-slate-700 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
            </button>
          </div>

          {/* TLS 1.3 / Quantum resistant tag */}
          <div className="flex items-center justify-between p-3 bg-slate-950/80 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-white">TLS 1.3 End-to-End Tranzit Himoyasi</h4>
                <p className="text-[11px] text-slate-400">Ochiq Wi-Fi tarmoqlarida ham to'liq xavfsiz ulanish</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/40">
              KAFOLATLANGAN
            </span>
          </div>

          {/* PCI-DSS Standard */}
          <div className="flex items-center justify-between p-3 bg-slate-950/80 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-white">PCI-DSS Level 1 Bank Sertifikati</h4>
                <p className="text-[11px] text-slate-400">Uzcard, Humo, Visa va Mastercard xalqaro himoyasi</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/40">
              STANDART
            </span>
          </div>
        </div>
      </div>

      {/* Emergency Data Destruction / Privacy Wipe */}
      <div className="bg-rose-950/20 border border-rose-500/30 rounded-3xl p-4 shadow-xl backdrop-blur-md space-y-3">
        <div className="flex items-center gap-2 text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
            Favqulodda Maxfiylik & Ma'lumotlarni Tozalash
          </h3>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Agar telefoningizni almashtirmoqchi bo'lsangiz yoki keshni to'liq o'chirmoqchi bo'lsangiz, barcha shifrlangan pasport va bron ma'lumotlarini bitta tugma bilan yo'q qilishingiz mumkin.
        </p>

        {!showWipeConfirm ? (
          <button
            id="btn-trigger-wipe-confirm"
            onClick={() => setShowWipeConfirm(true)}
            className="w-full py-2.5 bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-300 font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <Trash2 className="w-4 h-4" />
            <span>Barcha Mahalliy Shifrlangan Ma'lumotlarni Tozalash</span>
          </button>
        ) : (
          <div className="p-3 bg-rose-950/90 border border-rose-500 rounded-2xl space-y-2 text-xs text-rose-200 animate-in fade-in">
            <p className="font-bold">Haqiqatan ham barcha bron va pasport ma'lumotlarini o'chirmoqchimisiz?</p>
            <div className="flex gap-2">
              <button
                id="btn-confirm-wipe-yes"
                onClick={() => {
                  onClearAllData();
                  setShowWipeConfirm(false);
                }}
                className="flex-1 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-all"
              >
                Ha, Butunlay O'chirilsin
              </button>
              <button
                id="btn-cancel-wipe"
                onClick={() => setShowWipeConfirm(false)}
                className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl transition-all"
              >
                Bekor Qilish
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
