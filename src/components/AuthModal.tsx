import React, { useState } from 'react';
import { ShieldAlert, UserCheck, X } from 'lucide-react';
import { PRESEEDED_DEMO_USERS, useEduspace } from '../context/EduspaceContext';

export function AuthModal() {
  const {
    authModalOpen,
    authModalTab,
    openAuthModal,
    closeAuthModal,
    loginDemoUser,
    quickLoginDemoAccount,
    registerDemoUser,
  } = useEduspace();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [track, setTrack] = useState('Veb-dasturlash');
  const [error, setError] = useState<string | null>(null);

  if (!authModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginDemoUser(email, password);
    if (!res.ok) setError(res.error ?? "Kirishda xatolik yuz berdi.");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = registerDemoUser(fullName, email, password, track);
    if (!res.ok) setError(res.error ?? "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Oynani yopish"
          className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5">
          <h2 id="auth-modal-title" className="font-display text-2xl font-bold text-slate-950">
            {authModalTab === 'login' ? 'Talaba kabinetiga kirish' : 'Yangi demo hisob yaratish'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Kurslarga yozilish, darslarni kuzatish va sertifikat olish uchun hisobingizga kiring.
          </p>
        </div>

        {/* Clear distinction between Demo Auth and Real Backend Auth */}
        <div className="mb-6 rounded-xl border border-violet-200 bg-violet-50/70 p-3.5 text-xs leading-relaxed text-slate-800">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
            <div>
              <p className="font-semibold text-slate-950">
                Demo autentifikatsiya rejimi (LocalStorage)
              </p>
              <p className="mt-0.5 text-slate-600">
                Bu haqiqiy server autentifikatsiyasi emas. Barcha hisoblar, kurs jarayonlari va
                sertifikatlar faqat sizning brauzeringiz xotirasida saqlanadi.
              </p>
            </div>
          </div>
        </div>

        {/* Segmented Auth Mode Switch */}
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setError(null);
              openAuthModal('login');
            }}
            className={`rounded-md py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              authModalTab === 'login'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Kirish
          </button>
          <button
            type="button"
            onClick={() => {
              setError(null);
              openAuthModal('register');
            }}
            className={`rounded-md py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              authModalTab === 'register'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Ro‘yxatdan o‘tish
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800">
            {error}
          </div>
        )}

        {authModalTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-800">
                Elektron pochta
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dilshod.alimov@eduspace.uz"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-800">
                Parol
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="demo1234"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
            >
              Hisobga kirish
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="mb-1.5 block text-sm font-medium text-slate-800">
                Ism va familiya
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masalan: Jasur Mahmudov"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-sm font-medium text-slate-800">
                Elektron pochta
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ism@eduspace.uz"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium text-slate-800">
                  Parol (kamida 6 belgi)
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 6 belgi"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reg-track" className="mb-1.5 block text-sm font-medium text-slate-800">
                  Asosiy yo‘nalish
                </label>
                <select
                  id="reg-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
                >
                  <option value="Veb-dasturlash">Veb-dasturlash</option>
                  <option value="Dasturlash">Dasturlash</option>
                  <option value="Sun'iy intellekt">Sun’iy intellekt</option>
                  <option value="UI/UX dizayn">UI/UX dizayn</option>
                  <option value="Grafik dizayn">Grafik dizayn</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Biznes va Moliya">Biznes va Moliya</option>
                  <option value="Ingliz tili">Ingliz tili</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
            >
              Demo hisobni yaratish
            </button>
          </form>
        )}

        {/* One-Click Pre-seeded Demo Accounts */}
        <div className="mt-6 border-t border-slate-200 pt-5">
          <p className="mb-3 text-xs font-medium text-slate-500">
            Tezkor sinov uchun tayyor demo hisoblar (parol: demo1234):
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {PRESEEDED_DEMO_USERS.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => quickLoginDemoAccount(demo.id)}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-violet-400 hover:bg-violet-50/40"
              >
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-900">{demo.fullName}</div>
                  <div className="truncate text-xs text-slate-500">{demo.track}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
