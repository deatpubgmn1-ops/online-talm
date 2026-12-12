import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import { COURSES } from '../data/courses';
import { ALL_CATEGORIES, CATEGORY_SUMMARIES } from '../data/domainTemplates';
import { HERO_BANNER_IMAGE, INSTRUCTORS } from '../data/instructors';
import { useEduspace } from '../context/EduspaceContext';
import { CourseCard } from './CourseCard';

export function HomeView() {
  const { navigate, openAuthModal, currentUser } = useEduspace();
  const [heroImgErr, setHeroImgErr] = useState(false);

  const featuredCourses = [
    COURSES[10], // React 19
    COURSES[0],  // Python
    COURSES[18], // Machine Learning
    COURSES[36], // Figma
    COURSES[48], // IELTS
    COURSES[72], // Digital Marketing
  ].filter(Boolean);

  const featuredInstructors = INSTRUCTORS.slice(0, 4);

  return (
    <main>
      {/* Hero Split Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-violet-700">
                EDUSPACE onlayn ta’lim ekotizimi
              </p>
              <h1 className="font-display mt-3 text-balance text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Kasbiy o‘sish uchun tizimli va amaliy onlayn ta’lim
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Dasturlash, sun’iy intellekt, UI/UX dizayn, moliya, marketing va xorijiy tillar
                bo‘yicha 108 ta mualliflik kursi. Har bir kurs aniq o‘quv dasturi, nazorat
                testlari va rasmiy sertifikat bilan yakunlanadi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'Barchasi' })}
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800 whitespace-nowrap"
                >
                  Kurslar katalogini ko‘rish
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    currentUser ? navigate('dashboard') : openAuthModal('register')
                  }
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-950 whitespace-nowrap"
                >
                  {currentUser ? 'Talaba kabinetiga o‘tish' : 'Demo hisob ochish'}
                </button>
              </div>
            </div>

            {/* Right Educational Banner Photo */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
                {!heroImgErr ? (
                  <img
                    src={HERO_BANNER_IMAGE}
                    alt="EDUSPACE zamonaviy o‘quv studiyasi"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgErr(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 p-8 text-center text-white">
                    <GraduationCap className="mb-3 h-10 w-10 text-violet-300" />
                    <p className="font-display text-xl font-bold">EDUSPACE Ta’lim Studiyasi</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4">
            <div>
              <div className="font-display text-3xl font-extrabold text-slate-950 tabular-nums">
                108
              </div>
              <div className="mt-1 text-sm text-slate-600">Mualliflik amaliy kursi</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-slate-950 tabular-nums">
                12
              </div>
              <div className="mt-1 text-sm text-slate-600">Talab yuqori kasb yo‘nalishi</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-slate-950 tabular-nums">
                1 188
              </div>
              <div className="mt-1 text-sm text-slate-600">Tizimli modul darslari</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-violet-700 tabular-nums">
                42 800+
              </div>
              <div className="mt-1 text-sm text-slate-600">Platforma tinglovchilari</div>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Disciplines Directory */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                O‘n ikki asosiy ta’lim yo‘nalishi
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Har bir yo‘nalishda boshlang‘ichdan yuqori darajagacha bo‘lgan 9 tadan maxsus kurs
                mavjud.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'Barchasi' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 whitespace-nowrap"
            >
              Barcha 108 ta kurs
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_CATEGORIES.map((category) => {
              const count = COURSES.filter((c) => c.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => navigate('catalog', { category })}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-violet-400"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-slate-950">
                        {category}
                      </h3>
                      <span className="font-mono text-xs font-medium text-violet-700 tabular-nums">
                        {count} kurs
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {CATEGORY_SUMMARIES[category]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                Eng ko‘p tanlangan kurslar
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Tinglovchilar tomonidan eng yuqori baholangan va amaliy natija beruvchi dasturlar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'Barchasi' })}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-950 whitespace-nowrap"
            >
              Katalogga o‘tish
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Learning Methodology + Instructors */}
      <section className="bg-slate-950 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Amaliyot, nazorat testi va tasdiqlangan sertifikat
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                EDUSPACE platformasida har bir kurs quruq ma’ruza emas, balki aniq o‘lchanadigan
                o‘quv jarayonidir.
              </p>

              <ul className="mt-7 space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  <span>
                    Modullarga bo‘lingan darslar, matnli konspektlar va shaxsiy qaydlar daftari
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  <span>
                    Har bir dars yakunida o‘zlashtirish foizini avtomatik hisoblovchi progress tizimi
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  <span>
                    80% va undan yuqori natija bilan yakuniy testni topshirganda seriya raqamli
                    sertifikat
                  </span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => navigate('instructors')}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                Barcha o‘qituvchilar bilan tanishish
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {featuredInstructors.map((inst) => (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => navigate('instructors', { instructorId: inst.id })}
                  className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/90 p-4 text-left transition-colors hover:border-violet-500"
                >
                  <img
                    src={inst.avatarUrl}
                    alt={inst.fullName}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate font-display text-base font-bold text-white">
                      {inst.fullName}
                    </div>
                    <div className="truncate text-xs text-violet-300">{inst.specialty}</div>
                    <div className="mt-1 truncate text-xs text-slate-400">{inst.role}</div>
                    <div className="mt-1.5 font-mono text-xs text-slate-300 tabular-nums">
                      {inst.experienceYears} yil tajriba · {inst.rating.toFixed(1)} reyting
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
