import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Mail,
  Phone,
  RefreshCw,
  X,
} from 'lucide-react';
import { AdminAuth } from '../types';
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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [smsCodeInput, setSmsCodeInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [smsSent, setSmsSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [resetCodeVerified, setResetCodeVerified] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const isAuthorizedPhone = (input: string): boolean => {
    const target = normalizePhone(input);
    const adminNorm = normalizePhone(adminAuth.phone || storePhone);
    const storeNorm = normalizePhone(storePhone);
    return target.length > 0 && (target === adminNorm || target === storeNorm);
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrorMessage('');
    setSuccessMessage('');
    setGeneratedCode(null);
    setSmsSent(false);
    setSmsCodeInput('');
    setResetCodeVerified(false);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const matchesEmail = email.trim().toLowerCase() === adminAuth.email.toLowerCase();
    const matchesPass = password === adminAuth.passwordHash;

    if (matchesEmail && matchesPass) {
      onLoginSuccess();
    } else {
      setErrorMessage('E-posta adresi veya şifre hatalı.');
    }
  };

  const handleSendCode = (targetPhone: string, reason: 'login' | 'reset') => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!targetPhone.trim()) {
      setErrorMessage('Lütfen telefon numarası giriniz.');
      return;
    }

    if (!isAuthorizedPhone(targetPhone)) {
      setErrorMessage('Girilen telefon numarası kayıtlı yönetici numarasıyla eşleşmiyor.');
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setSmsSent(true);
    setCountdown(120);
    setSmsCodeInput('');
    setSuccessMessage(
      reason === 'login'
        ? 'Doğrulama kodu telefonunuza gönderildi.'
        : 'Şifre sıfırlama kodu telefonunuza gönderildi.'
    );
  };

  const handleVerifyPhoneLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!generatedCode || smsCodeInput.trim() !== generatedCode) {
      setErrorMessage('Doğrulama kodu hatalı.');
      return;
    }

    onLoginSuccess();
  };

  const handleVerifyResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!generatedCode || smsCodeInput.trim() !== generatedCode) {
      setErrorMessage('Girdiğiniz doğrulama kodu hatalı.');
      return;
    }

    setResetCodeVerified(true);
    setSuccessMessage('Kod doğrulandı. Yeni şifrenizi belirleyebilirsiniz.');
  };

  const handleSaveNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (newPassword.length < 4) {
      setErrorMessage('Yeni şifre en az 4 karakter olmalıdır.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Yeni şifreler eşleşmiyor.');
      return;
    }

    onSaveAdminAuth({
      ...adminAuth,
      passwordHash: newPassword.trim(),
    });
    setSuccessMessage('Şifreniz güncellendi.');
    setTimeout(() => onLoginSuccess(), 600);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white text-[#141311] border border-[#DED7C9] shadow-2xl p-6 sm:p-8 space-y-5 z-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-stone-400 hover:text-[#141311] transition-colors cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1 pr-6">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A6D1B] font-medium">
            Mağaza Yönetimi
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141311]">
            {mode === 'forgot-password'
              ? 'Şifre Sıfırlama'
              : mode === 'phone-sms'
              ? 'Telefon ile Giriş'
              : 'Yönetici Girişi'}
          </h3>
          <p className="text-xs text-stone-500">
            {mode === 'forgot-password'
              ? 'Kayıtlı telefon numaranıza gönderilen kod ile şifrenizi yenileyin.'
              : mode === 'phone-sms'
              ? 'Yetkili telefon numaranıza gelen 6 haneli doğrulama koduyla giriş yapın.'
              : 'Devam etmek için yönetici bilgilerinizi giriniz.'}
          </p>
        </div>

        {mode !== 'forgot-password' && (
          <div className="grid grid-cols-2 border border-[#E5DFD3] bg-[#FAF8F5] p-1 text-xs">
            <button
              type="button"
              onClick={() => switchMode('email-password')}
              className={`py-2 px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'email-password'
                  ? 'bg-[#141311] text-white font-medium'
                  : 'text-stone-600 hover:text-[#141311]'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>E-posta &amp; Şifre</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('phone-sms')}
              className={`py-2 px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'phone-sms'
                  ? 'bg-[#141311] text-white font-medium'
                  : 'text-stone-600 hover:text-[#141311]'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Telefon ile Giriş</span>
            </button>
          </div>
        )}

        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {generatedCode && smsSent && (
          <div className="p-3.5 bg-[#FAF8F5] border border-[#D4AF37]/60 space-y-2 text-xs">
            <div className="flex items-center justify-between text-stone-500">
              <span className="font-medium text-[#141311]">SMS Doğrulama Kodu</span>
              <span className="tabular-nums">
                {countdown > 0 ? `${countdown} sn` : 'Süre doldu'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-base font-semibold tracking-[0.2em] text-[#141311] tabular-nums">
                {generatedCode}
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(generatedCode)}
                className="inline-flex items-center gap-1 text-[11px] text-[#8A6D1B] hover:text-[#141311] cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {mode === 'email-password' && (
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
              >
                E-posta Adresi
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="off"
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3.5 py-2.5 text-xs text-[#141311]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="text-[11px] uppercase tracking-wider text-stone-600 font-medium"
                >
                  Şifre
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('forgot-password')}
                  className="text-xs text-[#8A6D1B] hover:text-[#141311] underline underline-offset-2 cursor-pointer"
                >
                  Şifremi Unuttum
                </button>
              </div>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="off"
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3.5 py-2.5 text-xs text-[#141311]"
              />
            </div>

            <button
              type="submit"
              className="btn-gold w-full py-3 text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              Giriş Yap
            </button>
          </form>
        )}

        {mode === 'phone-sms' && (
          <div className="space-y-4">
            {!smsSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendCode(phoneInput, 'login');
                }}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="sms-phone"
                    className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
                  >
                    Telefon Numarası
                  </label>
                  <input
                    id="sms-phone"
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3.5 py-2.5 text-xs text-[#141311] tabular-nums"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Doğrulama Kodu Gönder
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyPhoneLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="sms-code"
                    className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
                  >
                    6 Haneli Doğrulama Kodu
                  </label>
                  <input
                    id="sms-code"
                    type="text"
                    maxLength={6}
                    value={smsCodeInput}
                    onChange={(e) => setSmsCodeInput(e.target.value.replace(/\D/g, ''))}
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3.5 py-2.5 text-base tracking-[0.25em] text-center font-semibold text-[#141311] tabular-nums"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Onayla ve Giriş Yap
                </button>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSmsSent(false);
                      setGeneratedCode(null);
                    }}
                    className="text-stone-500 hover:text-[#141311] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Numarayı Değiştir</span>
                  </button>

                  <button
                    type="button"
                    disabled={countdown > 0}
                    onClick={() => handleSendCode(phoneInput, 'login')}
                    className={`inline-flex items-center gap-1 cursor-pointer ${
                      countdown > 0 ? 'text-stone-400' : 'text-[#8A6D1B] hover:text-[#141311]'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{countdown > 0 ? `${countdown}s` : 'Tekrar Gönder'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {mode === 'forgot-password' && (
          <div className="space-y-4">
            {!resetCodeVerified ? (
              !smsSent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendCode(phoneInput, 'reset');
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="reset-phone"
                      className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
                    >
                      Kayıtlı Telefon Numaranız
                    </label>
                    <input
                      id="reset-phone"
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      required
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3.5 py-2.5 text-xs text-[#141311] tabular-nums"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold w-full py-3 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Sıfırlama Kodu Gönder
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => switchMode('email-password')}
                      className="text-xs text-stone-500 hover:text-[#141311] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Giriş Ekranına Dön</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyResetCode} className="space-y-4">
                  <div>
                    <label
                      htmlFor="reset-code"
                      className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
                    >
                      SMS Onay Kodu
                    </label>
                    <input
                      id="reset-code"
                      type="text"
                      maxLength={6}
                      value={smsCodeInput}
                      onChange={(e) => setSmsCodeInput(e.target.value.replace(/\D/g, ''))}
                      required
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3.5 py-2.5 text-base tracking-[0.25em] text-center font-semibold text-[#141311] tabular-nums"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold w-full py-3 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Kodu Doğrula
                  </button>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSmsSent(false);
                        setGeneratedCode(null);
                      }}
                      className="text-stone-500 hover:text-[#141311] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Geri</span>
                    </button>
                    <button
                      type="button"
                      disabled={countdown > 0}
                      onClick={() => handleSendCode(phoneInput, 'reset')}
                      className={`inline-flex items-center gap-1 cursor-pointer ${
                        countdown > 0 ? 'text-stone-400' : 'text-[#8A6D1B] hover:text-[#141311]'
                      }`}
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{countdown > 0 ? `${countdown}s` : 'Tekrar Gönder'}</span>
                    </button>
                  </div>
                </form>
              )
            ) : (
              <form onSubmit={handleSaveNewPassword} className="space-y-4">
                <div>
                  <label
                    htmlFor="new-pass"
                    className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
                  >
                    Yeni Şifre
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                    <input
                      id="new-pass"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none pl-9 pr-3.5 py-2.5 text-xs text-[#141311]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirm-pass"
                    className="block text-[11px] uppercase tracking-wider text-stone-600 font-medium mb-1.5"
                  >
                    Yeni Şifre (Tekrar)
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                    <input
                      id="confirm-pass"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none pl-9 pr-3.5 py-2.5 text-xs text-[#141311]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Şifreyi Güncelle
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
