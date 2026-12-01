import React, { useState, useEffect } from 'react';
import { AdminAuth } from '../types';
import {
  X,
  Lock,
  Mail,
  Phone,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  ArrowLeft,
  Smartphone,
  ShieldCheck,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';
import { normalizePhone } from '../data/storage';

interface AdminLoginModalProps {
  adminAuth: AdminAuth;
  storePhone?: string;
  onSaveAdminAuth: (auth: AdminAuth) => void;
  onLoginSuccess: () => void;
  onClose: () => void;
}

type AuthMode = 'email-password' | 'phone-sms' | 'forgot-password';

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  adminAuth,
  storePhone = '0532 602 02 58',
  onSaveAdminAuth,
  onLoginSuccess,
  onClose,
}) => {
  const [mode, setMode] = useState<AuthMode>('email-password');

  // Form states
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [phoneInput, setPhoneInput] = useState<string>('');
  const [smsCodeInput, setSmsCodeInput] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  // SMS & Verification states
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [smsSentNotice, setSmsSentNotice] = useState<boolean>(false);
  const [smsCountdown, setSmsCountdown] = useState<number>(0);
  const [codeVerifiedForReset, setCodeVerifiedForReset] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Error & Status messages
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Countdown timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (smsCountdown > 0) {
      timer = setTimeout(() => {
        setSmsCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [smsCountdown]);

  // Check if a phone matches registered admin or store phone
  const isAuthorizedPhone = (input: string): boolean => {
    const inputNorm = normalizePhone(input);
    const adminNorm = normalizePhone(adminAuth.phone || storePhone);
    const storeNorm = normalizePhone(storePhone);
    return inputNorm === adminNorm || inputNorm === storeNorm;
  };

  // 1. Email & Password Login
  const handleEmailLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (
      email.trim().toLowerCase() === adminAuth.email.toLowerCase() &&
      password === adminAuth.passwordHash
    ) {
      onLoginSuccess();
    } else {
      setErrorMessage('E-posta adresi veya şifre hatalı. Lütfen bilgilerinizi kontrol ediniz.');
    }
  };

  // 2. Send SMS Code (for Phone Login or Forgot Password)
  const handleSendSmsCode = (targetPhone: string, reason: 'login' | 'reset') => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!targetPhone.trim()) {
      setErrorMessage('Lütfen geçerli bir telefon numarası giriniz.');
      return;
    }

    if (!isAuthorizedPhone(targetPhone)) {
      setErrorMessage(
        'Girilen telefon numarası sisteme kayıtlı yetkili yönetici numarası ile eşleşmedi.'
      );
      return;
    }

    // Generate random 6-digit code
    const randomCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(randomCode);
    setSmsSentNotice(true);
    setSmsCountdown(120);
    setSmsCodeInput('');

    if (reason === 'login') {
      setSuccessMessage('Doğrulama kodu telefonunuza SMS olarak iletildi.');
    } else {
      setSuccessMessage('Şifre sıfırlama kodu telefonunuza SMS olarak iletildi.');
    }
  };

  // 3. Verify Phone SMS Login
  const handlePhoneLoginVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!generatedCode) {
      setErrorMessage('Lütfen önce doğrulama kodu talep ediniz.');
      return;
    }

    if (smsCodeInput.trim() === generatedCode.trim()) {
      onLoginSuccess();
    } else {
      setErrorMessage('Girdiğiniz 6 haneli doğrulama kodu hatalı. Lütfen tekrar deneyiniz.');
    }
  };

  // 4. Verify Code for Password Reset
  const handleVerifyResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!generatedCode) {
      setErrorMessage('Lütfen önce şifre sıfırlama kodu talep ediniz.');
      return;
    }

    if (smsCodeInput.trim() === generatedCode.trim()) {
      setCodeVerifiedForReset(true);
      setSuccessMessage('Kod doğrulandı. Şimdi lütfen yeni şifrenizi belirleyiniz.');
    } else {
      setErrorMessage('Girdiğiniz doğrulama kodu hatalı.');
    }
  };

  // 5. Submit New Password
  const handleSetNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!newPassword || newPassword.length < 4) {
      setErrorMessage('Yeni şifre en az 4 karakter olmalıdır.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Yeni şifreler birbiriyle eşleşmiyor.');
      return;
    }

    const updatedAuth: AdminAuth = {
      ...adminAuth,
      passwordHash: newPassword.trim(),
    };

    onSaveAdminAuth(updatedAuth);
    setSuccessMessage('Şifreniz başarıyla güncellendi! Yönetim paneline aktarılıyorsunuz...');
    setTimeout(() => {
      onLoginSuccess();
    }, 800);
  };

  // Quick helper to fill simulated code into input
  const handleFillCode = (code: string) => {
    setSmsCodeInput(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Reset inner states when changing mode
  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setErrorMessage('');
    setSuccessMessage('');
    setGeneratedCode(null);
    setSmsSentNotice(false);
    setSmsCodeInput('');
    setCodeVerifiedForReset(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#121212] border border-[#d4af37]/40 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6 z-10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon & Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full border border-[#d4af37] bg-[#1a1a1a] text-[#d4af37] flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(212,175,55,0.25)]">
            {mode === 'forgot-password' ? (
              <KeyRound className="w-5 h-5" />
            ) : mode === 'phone-sms' ? (
              <Smartphone className="w-5 h-5" />
            ) : (
              <Lock className="w-5 h-5" />
            )}
          </div>
          <h3 className="text-2xl font-serif-luxury font-medium text-white">
            {mode === 'forgot-password'
              ? 'Şifremi Unuttum'
              : mode === 'phone-sms'
              ? 'Telefonla SMS Girişi'
              : 'Yönetici Girişi'}
          </h3>
          <p className="text-xs text-stone-400 font-light">
            {mode === 'forgot-password'
              ? 'Kayıtlı telefon numaranıza doğrulama kodu göndererek şifrenizi yenileyin.'
              : mode === 'phone-sms'
              ? 'Telefon numaranıza gelen tek kullanımlık SMS koduyla şifresiz giriş yapın.'
              : 'BAYRAK KUYUMCULUK Yönetim Paneline erişmek için bilgilerinizi giriniz.'}
          </p>
        </div>

        {/* Login Method Tabs (Only on login modes) */}
        {mode !== 'forgot-password' && (
          <div className="grid grid-cols-2 p-1 bg-[#181818] rounded-lg border border-stone-800 text-xs font-medium">
            <button
              type="button"
              onClick={() => switchMode('email-password')}
              className={`py-2 px-3 rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'email-password'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-sm'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>E-posta & Şifre</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('phone-sms')}
              className={`py-2 px-3 rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'phone-sms'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-sm'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Telefon ile Giriş</span>
            </button>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3 rounded bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="p-3 rounded bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Simulated Incoming SMS Notification Card */}
        {generatedCode && smsSentNotice && (
          <div className="p-3.5 rounded-lg bg-[#181818] border border-[#d4af37]/60 shadow-[0_0_20px_rgba(212,175,55,0.15)] space-y-2 animate-fadeIn">
            <div className="flex items-center justify-between text-xs text-[#d4af37]">
              <div className="flex items-center gap-1.5 font-semibold">
                <Smartphone className="w-4 h-4" />
                <span>Gelen SMS Bildirimi</span>
              </div>
              <span className="text-[10px] text-stone-400 font-mono">Şimdi</span>
            </div>
            <p className="text-xs text-stone-300 font-light leading-relaxed">
              <strong>BAYRAK KUYUMCULUK:</strong> Güvenlik doğrulama kodunuz:{' '}
              <span className="font-mono text-sm font-bold text-white tracking-widest bg-black/60 px-2 py-0.5 rounded border border-[#d4af37]/40">
                {generatedCode}
              </span>
            </p>
            <div className="flex items-center justify-between pt-1 text-[11px]">
              <span className="text-stone-400 font-mono">
                {smsCountdown > 0 ? `${smsCountdown} sn içinde geçerli` : 'Süre doldu'}
              </span>
              <button
                type="button"
                onClick={() => handleFillCode(generatedCode)}
                className="text-[#d4af37] hover:underline flex items-center gap-1 cursor-pointer font-medium"
              >
                {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedCode ? 'Koda Aktarıldı' : 'Kodu Alana Aktar'}</span>
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* MODE 1: EMAIL & PASSWORD LOGIN */}
        {/* ============================================================== */}
        {mode === 'email-password' && (
          <form onSubmit={handleEmailLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                Yönetici E-Postası
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@bayrak.com"
                  required
                  className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-stone-600 font-sans"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium">
                  Şifre
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('forgot-password')}
                  className="text-xs text-[#d4af37] hover:underline cursor-pointer"
                >
                  Şifremi Unuttum?
                </button>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-stone-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="gold-button w-full py-3 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer mt-2"
            >
              Yönetim Paneline Giriş Yap
            </button>
          </form>
        )}

        {/* ============================================================== */}
        {/* MODE 2: PHONE NUMBER LOGIN WITH SMS CODE */}
        {/* ============================================================== */}
        {mode === 'phone-sms' && (
          <div className="space-y-4">
            {!smsSentNotice ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendSmsCode(phoneInput, 'login');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                    Yetkili Telefon Numarası
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="0532 602 02 58"
                      required
                      className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-xs text-white font-mono placeholder:text-stone-600"
                    />
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1">
                    Mağazaya kayıtlı telefon numaranıza 6 haneli doğrulama SMS&apos;i iletilecektir.
                  </p>
                </div>

                <button
                  type="submit"
                  className="gold-button w-full py-3 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Doğrulama Kodu Gönder
                </button>
              </form>
            ) : (
              <form onSubmit={handlePhoneLoginVerify} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                    SMS Doğrulama Kodu (6 Haneli)
                  </label>
                  <div className="relative">
                    <ShieldCheck className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      maxLength={6}
                      value={smsCodeInput}
                      onChange={(e) => setSmsCodeInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="6 haneli kod"
                      required
                      className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-base tracking-widest text-center font-mono font-bold text-white placeholder:text-stone-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="gold-button w-full py-3 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Kodu Onayla ve Giriş Yap
                </button>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSmsSentNotice(false);
                      setGeneratedCode(null);
                    }}
                    className="text-stone-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Numarayı Değiştir</span>
                  </button>

                  <button
                    type="button"
                    disabled={smsCountdown > 0}
                    onClick={() => handleSendSmsCode(phoneInput, 'login')}
                    className={`flex items-center gap-1 cursor-pointer ${
                      smsCountdown > 0 ? 'text-stone-600' : 'text-[#d4af37] hover:underline'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{smsCountdown > 0 ? `Tekrar Gönder (${smsCountdown}s)` : 'Kodu Tekrar Gönder'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* MODE 3: ŞİFREMİ UNUTTUM FLOW */}
        {/* ============================================================== */}
        {mode === 'forgot-password' && (
          <div className="space-y-4">
            {!codeVerifiedForReset ? (
              // Step A: Phone input & code verification
              !smsSentNotice ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendSmsCode(phoneInput, 'reset');
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                      Kayıtlı Telefon Numaranız
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="0532 602 02 58"
                        required
                        className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-xs text-white font-mono placeholder:text-stone-600"
                      />
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">
                      Şifrenizi sıfırlayabilmeniz için yetkili telefon numaranıza SMS ile onay kodu iletilecektir.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="gold-button w-full py-3 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Sıfırlama Kodu Gönder
                  </button>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => switchMode('email-password')}
                      className="text-xs text-stone-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Giriş Ekranına Dön</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyResetCode} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                      SMS Sıfırlama Kodu (6 Haneli)
                    </label>
                    <div className="relative">
                      <ShieldCheck className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        maxLength={6}
                        value={smsCodeInput}
                        onChange={(e) => setSmsCodeInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="6 haneli kod"
                        required
                        className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-base tracking-widest text-center font-mono font-bold text-white placeholder:text-stone-600"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="gold-button w-full py-3 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Kodu Doğrula
                  </button>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSmsSentNotice(false);
                        setGeneratedCode(null);
                      }}
                      className="text-stone-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Numarayı Değiştir</span>
                    </button>

                    <button
                      type="button"
                      disabled={smsCountdown > 0}
                      onClick={() => handleSendSmsCode(phoneInput, 'reset')}
                      className={`flex items-center gap-1 cursor-pointer ${
                        smsCountdown > 0 ? 'text-stone-600' : 'text-[#d4af37] hover:underline'
                      }`}
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{smsCountdown > 0 ? `Tekrar Gönder (${smsCountdown}s)` : 'Kodu Tekrar Gönder'}</span>
                    </button>
                  </div>
                </form>
              )
            ) : (
              // Step B: Set new password
              <form onSubmit={handleSetNewPassword} className="space-y-4 animate-fadeIn">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                    Yeni Şifre
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Yeni şifrenizi giriniz"
                      required
                      className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-stone-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">
                    Yeni Şifre Tekrar
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Yeni şifrenizi tekrar giriniz"
                      required
                      className="w-full bg-[#181818] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-stone-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="gold-button w-full py-3 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Yeni Şifreyi Kaydet ve Giriş Yap
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
