import { useState } from 'react';
import { Award, Check, Copy, Printer, ShieldCheck } from 'lucide-react';
import { useEduspace } from '../context/EduspaceContext';
import { Certificate } from '../types/lms';

export function CertificatesView() {
  const { currentUser, progress, openAuthModal, navigate } = useEduspace();
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-10">
          <Award className="mx-auto h-10 w-10 text-violet-700" />
          <h1 className="font-display mt-4 text-2xl font-bold text-slate-950">
            Sertifikatlar bo‘limi
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Rasmiy sertifikatlaringizni ko‘rish va PDF formatida yuklab olish uchun demo hisobingizga
            kiring. Tayyor natijalarni ko‘rish uchun Dilshodbek Alimov demo hisobidan foydalanishingiz
            mumkin.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="mt-6 rounded-lg bg-violet-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Hisobga kirish
          </button>
        </div>
      </main>
    );
  }

  const certificates = progress.certificates;
  const activeCert: Certificate | undefined =
    certificates.find((c) => c.id === selectedCertId) ?? certificates[0];

  const handleCopySerial = async (serial: string) => {
    try {
      await navigator.clipboard.writeText(serial);
      setCopiedId(serial);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="no-print mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950">
            Mening sertifikatlarim
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Yakuniy testdan kamida 80% ball to‘plagan kurslaringiz uchun berilgan rasmiy
            sertifikatlar.
          </p>
        </div>
        <div className="font-mono text-sm font-semibold text-violet-700 tabular-nums">
          Jami sertifikatlar: {certificates.length}
        </div>
      </div>

      {certificates.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <Award className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="font-display mt-4 text-xl font-bold text-slate-950">
            Hozircha sertifikatlar mavjud emas
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Istalgan kursga yoziling va yakuniy nazorat testidan kamida 80% natija qayd eting —
            sertifikat avtomatik rasmiylashtiriladi.
          </p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-6 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Kurs tanlash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certificates Selector List */}
          <div className="no-print space-y-3 lg:col-span-4">
            {certificates.map((cert) => {
              const selected = activeCert?.id === cert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCertId(cert.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-violet-600 bg-violet-50/50'
                      : 'border-slate-200 bg-white hover:border-slate-400'
                  }`}
                >
                  <div className="text-xs font-medium text-violet-700">{cert.category}</div>
                  <div className="mt-1 font-display text-sm font-bold text-slate-950">
                    {cert.courseTitle}
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-xs text-slate-500 tabular-nums">
                    <span>{cert.serialNumber}</span>
                    <span>Natija: {cert.scorePercent}%</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Printable Certificate Preview */}
          {activeCert && (
            <div className="lg:col-span-8">
              <div className="no-print mb-4 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => handleCopySerial(activeCert.serialNumber)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-950"
                >
                  {copiedId === activeCert.serialNumber ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Nusxalandi
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Seriya kodini nusxalash
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Chop etish / PDF saqlash
                </button>
              </div>

              <div className="print-certificate relative overflow-hidden rounded-2xl border-2 border-slate-950 bg-white p-8 shadow-sm sm:p-12">
                {/* Architectural Corner Accents */}
                <div className="pointer-events-none absolute top-0 right-0 h-28 w-28 border-b border-l border-slate-200 bg-violet-50/50" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-20 border-t border-r border-slate-200 bg-slate-50" />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
                    <div>
                      <div className="font-display text-2xl font-extrabold tracking-tight text-slate-950">
                        EDUSPACE
                      </div>
                      <div className="text-xs font-medium text-slate-500">
                        Professional onlayn ta’lim platformasi
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800">
                      <ShieldCheck className="h-4 w-4 text-violet-700" />
                      Tasdiqlangan hujjat
                    </div>
                  </div>

                  <div className="py-8">
                    <p className="text-xs font-semibold tracking-wider text-violet-700 uppercase">
                      Bitiruv sertifikati
                    </p>
                    <p className="mt-4 text-sm text-slate-600">
                      Ushbu sertifikat quyidagi tinglovchiga beriladi:
                    </p>
                    <h2 className="font-display mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                      {activeCert.studentName}
                    </h2>

                    <p className="mt-6 text-sm leading-relaxed text-slate-600">
                      Mazkur tinglovchi <strong className="text-slate-950">{activeCert.category}</strong>{' '}
                      yo‘nalishi bo‘yicha quyidagi o‘quv dasturini muvaffaqiyatli yakunladi va
                      yakuniy testdan <strong className="font-mono text-slate-950 tabular-nums">{activeCert.scorePercent}%</strong>{' '}
                      natija ko‘rsatdi:
                    </p>

                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
                      <div className="font-display text-lg font-bold text-slate-950">
                        {activeCert.courseTitle}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3">
                    <div>
                      <div className="text-xs text-slate-500">Berilgan sana</div>
                      <div className="mt-1 font-mono text-sm font-semibold text-slate-950 tabular-nums">
                        {activeCert.issuedAt}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Kurs o‘qituvchisi</div>
                      <div className="mt-1 text-sm font-semibold text-slate-950">
                        {activeCert.instructorName}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Sertifikat seriyasi</div>
                      <div className="mt-1 font-mono text-sm font-semibold text-violet-700 tabular-nums">
                        {activeCert.serialNumber}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
