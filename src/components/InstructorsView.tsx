import { ArrowLeft, BookOpen, GraduationCap, Star, Users } from 'lucide-react';
import { COURSES } from '../data/courses';
import { INSTRUCTORS } from '../data/instructors';
import { useEduspace } from '../context/EduspaceContext';
import { CourseCard } from './CourseCard';

export function InstructorsView() {
  const { selectedInstructorId, setSelectedInstructorId } = useEduspace();

  const activeInstructor = selectedInstructorId
    ? INSTRUCTORS.find((i) => i.id === selectedInstructorId) ?? null
    : null;

  if (activeInstructor) {
    const instructorCourses = COURSES.filter((c) => c.instructorId === activeInstructor.id);

    return (
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setSelectedInstructorId(null)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Barcha o‘qituvchilar ro‘yxatiga qaytish
        </button>

        {/* Instructor Profile Header */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <img
              src={activeInstructor.avatarUrl}
              alt={activeInstructor.fullName}
              referrerPolicy="no-referrer"
              className="h-28 w-28 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <div className="text-xs font-semibold text-violet-700">
                {activeInstructor.specialty}
              </div>
              <h1 className="font-display mt-1 text-3xl font-extrabold text-slate-950">
                {activeInstructor.fullName}
              </h1>
              <p className="mt-1 text-base font-medium text-slate-700">{activeInstructor.role}</p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeInstructor.bio}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <GraduationCap className="h-4 w-4 text-slate-400" />
                <span>{activeInstructor.education}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 tabular-nums">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-950">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {activeInstructor.rating.toFixed(1)} o‘rtacha reyting
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-slate-400" />
                  {activeInstructor.studentsCount.toLocaleString('fr-FR')} tinglovchi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-slate-400" />
                  {instructorCourses.length} ta kurs
                </span>
                <span>Tajriba: {activeInstructor.experienceYears} yil</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span className="font-medium text-slate-700">Asosiy yo‘nalishlar:</span>
                <span>{activeInstructor.skills.join(' · ')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Instructor's Courses */}
        <section>
          <h2 className="font-display mb-5 text-2xl font-bold text-slate-950">
            O‘qituvchi muallifligidagi kurslar ({instructorCourses.length})
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {instructorCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950">
          EDUSPACE o‘qituvchilari
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
          Har bir yo‘nalish bo‘yicha amaliy tajribaga ega 12 nafar yetakchi mutaxassis. Batafsil
          ma’lumot va mualliflik kurslarini ko‘rish uchun o‘qituvchini tanlang.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INSTRUCTORS.map((inst) => {
          const courseCount = COURSES.filter((c) => c.instructorId === inst.id).length;
          return (
            <article
              key={inst.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-violet-400"
            >
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={inst.avatarUrl}
                    alt={inst.fullName}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-violet-700">{inst.specialty}</div>
                    <h2 className="truncate font-display text-lg font-bold text-slate-950">
                      {inst.fullName}
                    </h2>
                    <p className="truncate text-xs text-slate-600">{inst.role}</p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {inst.bio}
                </p>

                <div className="mt-4 text-xs text-slate-500">
                  {inst.skills.join(' · ')}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="font-mono text-xs text-slate-700 tabular-nums">
                  {courseCount} kurs · {inst.rating.toFixed(1)} reyting
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInstructorId(inst.id)}
                  className="rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-700 whitespace-nowrap"
                >
                  Profilni ochish
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
