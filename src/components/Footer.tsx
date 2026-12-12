import { useEduspace } from '../context/EduspaceContext';

export function Footer() {
  const { navigate } = useEduspace();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-lg font-extrabold tracking-tight text-slate-950">
              EDUSPACE
            </div>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
              Dasturlash, sun’iy intellekt, dizayn, biznes va tillar bo‘yicha tizimli onlayn ta’lim
              platformasi. Demo rejim barcha ma’lumotlarni brauzerda saqlaydi.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-slate-950">Platforma</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'Barchasi' })}
                  className="hover:text-violet-700"
                >
                  Kurslar katalogi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('instructors')}
                  className="hover:text-violet-700"
                >
                  O‘qituvchilar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="hover:text-violet-700"
                >
                  Talaba kabineti
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('certificates')}
                  className="hover:text-violet-700"
                >
                  Sertifikatlar
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-slate-950">Asosiy yo‘nalishlar</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'Dasturlash' })}
                  className="hover:text-violet-700"
                >
                  Dasturlash
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'Veb-dasturlash' })}
                  className="hover:text-violet-700"
                >
                  Veb-dasturlash
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: "Sun'iy intellekt" })}
                  className="hover:text-violet-700"
                >
                  Sun’iy intellekt
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'UI/UX dizayn' })}
                  className="hover:text-violet-700"
                >
                  UI/UX dizayn
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'Biznes' })}
                  className="hover:text-violet-700"
                >
                  Biznes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'Moliya' })}
                  className="hover:text-violet-700"
                >
                  Moliya
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 EDUSPACE. Barcha huquqlar himoyalangan.</p>
          <p>O‘zbekiston, Toshkent · Demo ta’lim muhiti</p>
        </div>
      </div>
    </footer>
  );
}
