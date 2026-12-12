import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Heart,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import { formatUzsPrice, getCourseById } from '../data/courses';
import { getInstructorById } from '../data/instructors';
import { useEduspace } from '../context/EduspaceContext';

export function CourseDetailView() {
  const {
    selectedCourseId,
    navigate,
    isEnrolled,
    enrollInCourse,
    isFavorite,
    toggleFavorite,
    progress,
    getCourseProgressPercent,
  } = useEduspace();

  const course = getCourseById(selectedCourseId);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});
  const [imgErr, setImgErr] = useState(false);

  if (!course) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-950">Kurs topilmadi</h1>
        <button
          type="button"
          onClick={() => navigate('catalog')}
          className="mt-4 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Katalogga qaytish
        </button>
      </main>
    );
  }

  const instructor = getInstructorById(course.instructorId);
  const enrolled = isEnrolled(course.id);
  const favorite = isFavorite(course.id);
  const completedLessons = progress.completedLessonIds[course.id] ?? [];
  const progressPct = getCourseProgressPercent(course.id);
  const quizAttempt = progress.quizAttempts[course.id];

  const isModuleOpen = (modId: string, idx: number) =>
    openModules[modId] !== undefined ? openModules[modId] : idx === 0;

  const toggleModule = (modId: string, idx: number) => {
    setOpenModules((prev) => ({
      ...prev,
      [modId]: !isModuleOpen(modId, idx),
    }));
  };

  return (
    <main className="bg-white">
      {/* Dark Navy Course Header */}
      <section className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Kurslar katalogiga qaytish
          </button>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-violet-300">
                <span>{course.category}</span>
                <span aria-hidden="true">·</span>
                <span>{course.level} daraja</span>
                <span aria-hidden="true">·</span>
                <span>Yangilangan: {course.updatedYear}-yil</span>
              </div>

              <h1 className="font-display mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {course.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {course.fullDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300 tabular-nums">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {course.rating.toFixed(1)} reyting
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-slate-400" />
                  {course.studentsCount.toLocaleString('fr-FR')} tinglovchi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-400" />
                  {course.durationHours} soat ({course.lessonCount} ta dars)
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <img
                  src={instructor.avatarUrl}
                  alt={instructor.fullName}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs text-slate-400">Kurs muallifi va o‘qituvchi</div>
                  <button
                    type="button"
                    onClick={() => navigate('instructors', { instructorId: instructor.id })}
                    className="text-sm font-semibold text-white hover:text-violet-300 hover:underline"
                  >
                    {instructor.fullName} — {instructor.role}
                  </button>
                </div>
              </div>
            </div>

            {/* Enrollment & Pricing Panel */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-white text-slate-900 shadow-lg">
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {!imgErr ? (
                    <img
                      src={course.coverImage}
                      alt={course.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErr(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-900 text-white">
                      <BookOpen className="h-10 w-10 text-violet-400" />
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                      {formatUzsPrice(course.priceUzs)}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      To‘liq kirish huquqi
                    </span>
                  </div>

                  {enrolled && (
                    <div className="mt-4 rounded-xl bg-violet-50 p-3.5">
                      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-800">
                        <span>Siz ushbu kursga yozilgansiz</span>
                        <span className="font-mono text-violet-700 tabular-nums">{progressPct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-violet-200">
                        <div
                          className="h-full bg-violet-700 transition-all"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-5 space-y-2.5">
                    {enrolled ? (
                      <>
                        <button
                          type="button"
                          onClick={() => navigate('lesson', { courseId: course.id })}
                          className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
                        >
                          <PlayCircle className="h-4 w-4" />
                          Darsni davom ettirish
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('quiz', { courseId: course.id })}
                          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-950"
                        >
                          <Award className="h-4 w-4 text-violet-700" />
                          {quizAttempt?.passed
                            ? `Yakuniy test topshirilgan (${quizAttempt.scorePercent}%)`
                            : 'Yakuniy testni topshirish'}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => enrollInCourse(course.id)}
                        className="w-full rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
                      >
                        Kursga yozilish
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleFavorite(course.id)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400"
                    >
                      <Heart className={`h-4 w-4 ${favorite ? 'fill-violet-700 text-violet-700' : ''}`} />
                      {favorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
                    </button>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-violet-700" />
                      {course.lessonCount} ta dars va amaliy mashg‘ulotlar
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-violet-700" />
                      5 savollik yakuniy nazorat testi
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-violet-700" />
                      80%+ natijada EDUSPACE rasmiy sertifikati
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes + Curriculum + Instructor Bio */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {/* Learning Outcomes */}
            <div className="rounded-2xl border border-slate-200 p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-slate-950">
                Kurs yakunida nimalarni o‘rganasiz
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {course.outcomes.map((outcome, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-slate-950">
                  O‘quv dasturi (Curriculum)
                </h2>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {course.curriculum.length} modul · {course.lessonCount} dars · {course.durationHours} soat
                </span>
              </div>

              <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
                {course.curriculum.map((mod, idx) => {
                  const open = isModuleOpen(mod.id, idx);
                  return (
                    <div key={mod.id} className="bg-white">
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id, idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50"
                      >
                        <div>
                          <div className="font-display text-sm font-bold text-slate-950 sm:text-base">
                            {mod.title}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                            {mod.lessons.length} ta dars
                          </div>
                        </div>
                        {open ? (
                          <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
                        )}
                      </button>

                      {open && (
                        <div className="divide-y divide-slate-100 border-t border-slate-100 bg-slate-50/50">
                          {mod.lessons.map((lesson) => {
                            const done = completedLessons.includes(lesson.id);
                            return (
                              <div
                                key={lesson.id}
                                className="flex items-center justify-between gap-4 px-5 py-3.5"
                              >
                                <div className="flex items-start gap-3">
                                  {done ? (
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                  ) : lesson.type === 'video' ? (
                                    <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
                                  ) : (
                                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                                  )}
                                  <div>
                                    <div className="text-sm font-medium text-slate-900">
                                      {lesson.title}
                                    </div>
                                    <div className="mt-0.5 text-xs text-slate-500">
                                      {lesson.type === 'video'
                                        ? 'Videodars'
                                        : lesson.type === 'matn'
                                          ? 'Nazariy qo‘llanma'
                                          : 'Amaliy mashg‘ulot'}
                                      {' · '}
                                      <span className="tabular-nums">{lesson.durationMinutes} daq</span>
                                    </div>
                                  </div>
                                </div>

                                {enrolled && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      navigate('lesson', {
                                        courseId: course.id,
                                        lessonId: lesson.id,
                                      })
                                    }
                                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:border-violet-600 hover:text-violet-700 whitespace-nowrap shrink-0"
                                  >
                                    Ochish
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Instructor Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="font-display text-lg font-bold text-slate-950">O‘qituvchi haqida</h2>
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={instructor.avatarUrl}
                  alt={instructor.fullName}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <div className="font-display text-base font-bold text-slate-950">
                    {instructor.fullName}
                  </div>
                  <div className="text-sm text-violet-700">{instructor.role}</div>
                  <div className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                    {instructor.experienceYears} yil tajriba · {instructor.studentsCount.toLocaleString('fr-FR')} o‘quvchi
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{instructor.bio}</p>
              <p className="mt-3 text-xs text-slate-500">{instructor.education}</p>
              <button
                type="button"
                onClick={() => navigate('instructors', { instructorId: instructor.id })}
                className="mt-5 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-950"
              >
                O‘qituvchi profili va barcha kurslari
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
