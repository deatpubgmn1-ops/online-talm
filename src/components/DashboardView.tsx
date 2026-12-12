import { Award, BookOpen, LogOut, PlayCircle, ShieldAlert, UserCheck } from 'lucide-react';
import { getCourseById } from '../data/courses';
import { getInstructorById } from '../data/instructors';
import { PRESEEDED_DEMO_USERS, useEduspace } from '../context/EduspaceContext';

export function DashboardView() {
  const {
    currentUser,
    openAuthModal,
    quickLoginDemoAccount,
    logoutUser,
    progress,
    getCourseProgressPercent,
    navigate,
  } = useEduspace();

  if (!currentUser) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-10">
          <h1 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            Talaba shaxsiy kabineti
          </h1>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600">
            Kurslaringizdagi o‘zlashtirish jarayonini kuzatish, dars qaydlarini saqlash va
            sertifikatlarni boshqarish uchun hisobingizga kiring yoki demo hisobdan foydalaning.
          </p>

          <div className="mx-auto mt-6 max-w-lg rounded-xl border border-violet-200 bg-violet-50/70 p-4 text-left text-xs leading-relaxed text-slate-700">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
              <div>
                <span className="font-semibold text-slate-950">
                  Demo autentifikatsiya (LocalStorage):
                </span>{' '}
                Haqiqiy server autentifikatsiyasi mavjud emas. Demo hisoblar orqali barcha
                funksiyalarni brauzer xotirasida sinab ko‘rishingiz mumkin.
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="rounded-lg bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
            >
              Kirish / Ro‘yxatdan o‘tish
            </button>
            {PRESEEDED_DEMO_USERS.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => quickLoginDemoAccount(demo.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:border-violet-600"
              >
                <UserCheck className="h-4 w-4 text-violet-700" />
                Demo: {demo.fullName}
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  const enrolledCourses = progress.enrolledCourseIds
    .map((id) => getCourseById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const totalCompletedLessons = Object.values(progress.completedLessonIds).reduce(
    (sum, list) => sum + list.length,
    0
  );

  const quizScores = Object.values(progress.quizAttempts);
  const avgQuizScore =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((acc, q) => acc + q.scorePercent, 0) / quizScores.length)
      : 0;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Demo Persistence Banner */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-violet-200 bg-violet-50/70 p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
          <span>
            <strong className="text-slate-950">Demo hisob faol:</strong> Barcha o‘zgarishlar
            (yozilgan kurslar, tugatilgan darslar, test natijalari va sertifikatlar) brauzerning
            LocalStorage xotirasida saqlanadi. Haqiqiy backend ulanmagan.
          </span>
        </div>

        <button
          type="button"
          onClick={logoutUser}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-rose-400 hover:text-rose-700 whitespace-nowrap"
        >
          <LogOut className="h-3.5 w-3.5" />
          Hisobdan chiqish
        </button>
      </div>

      {/* Student Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-violet-700">{currentUser.track}</p>
          <h1 className="font-display mt-1 text-3xl font-extrabold text-slate-950">
            Salom, {currentUser.fullName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{currentUser.email}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800 whitespace-nowrap"
          >
            Yangi kurs qo‘shish
          </button>
          <button
            type="button"
            onClick={() => navigate('certificates')}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:border-slate-950 whitespace-nowrap"
          >
            Sertifikatlarim
          </button>
        </div>
      </div>

      {/* 4 KPI Metrics */}
      <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Faol kurslar</div>
          <div className="font-display mt-2 text-3xl font-extrabold text-slate-950 tabular-nums">
            {enrolledCourses.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Yakunlangan darslar</div>
          <div className="font-display mt-2 text-3xl font-extrabold text-slate-950 tabular-nums">
            {totalCompletedLessons}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">O‘rtacha test natijasi</div>
          <div className="font-display mt-2 text-3xl font-extrabold text-violet-700 tabular-nums">
            {quizScores.length > 0 ? `${avgQuizScore}%` : '—'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Olingan sertifikatlar</div>
          <div className="font-display mt-2 text-3xl font-extrabold text-slate-950 tabular-nums">
            {progress.certificates.length}
          </div>
        </div>
      </div>

      {/* Enrolled Courses List */}
      <section>
        <h2 className="font-display mb-5 text-xl font-bold text-slate-950">
          O‘qilayotgan kurslarim
        </h2>

        {enrolledCourses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <BookOpen className="mx-auto h-9 w-9 text-slate-400" />
            <h3 className="font-display mt-3 text-lg font-bold text-slate-950">
              Hali hech qanday kursga yozilmagansiz
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              108 ta kursdan iborat katalogdan o‘zingizga mos dasturni tanlab boshlang.
            </p>
            <button
              type="button"
              onClick={() => navigate('catalog')}
              className="mt-5 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
            >
              Katalogga o‘tish
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {enrolledCourses.map((course) => {
              const pct = getCourseProgressPercent(course.id);
              const doneCount = progress.completedLessonIds[course.id]?.length ?? 0;
              const instructor = getInstructorById(course.instructorId);
              const attempt = progress.quizAttempts[course.id];

              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:gap-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-violet-700">
                      {course.category} · {course.level}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-950">
                      <button
                        type="button"
                        onClick={() => navigate('course-detail', { courseId: course.id })}
                        className="text-left hover:text-violet-700"
                      >
                        {course.title}
                      </button>
                    </h3>
                    <div className="mt-1 text-xs text-slate-500">
                      O‘qituvchi: {instructor.fullName}
                    </div>

                    <div className="mt-4">
                      <div className="mb-1 flex items-center justify-between text-xs text-slate-600">
                        <span className="tabular-nums">
                          {doneCount} / {course.lessonCount} dars yakunlandi
                        </span>
                        <span className="font-mono font-semibold text-slate-950 tabular-nums">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full bg-violet-700 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => navigate('lesson', { courseId: course.id })}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Darsni davom ettirish
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('quiz', { courseId: course.id })}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-slate-950"
                      >
                        <Award className="h-3.5 w-3.5 text-violet-700" />
                        {attempt?.passed
                          ? `Test: ${attempt.scorePercent}%`
                          : 'Yakuniy test'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
