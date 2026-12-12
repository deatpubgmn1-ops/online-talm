import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Save,
} from 'lucide-react';
import { getCourseById } from '../data/courses';
import { getInstructorById } from '../data/instructors';
import { useEduspace } from '../context/EduspaceContext';

export function LessonPlayerView() {
  const {
    selectedCourseId,
    selectedLessonId,
    navigate,
    isEnrolled,
    enrollInCourse,
    progress,
    toggleLessonComplete,
    saveLessonNote,
    getCourseProgressPercent,
  } = useEduspace();

  const course = getCourseById(selectedCourseId);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [noteDraft, setNoteDraft] = useState('');

  const allLessons = course ? course.curriculum.flatMap((m) => m.lessons) : [];
  const activeIndex = Math.max(
    0,
    allLessons.findIndex((l) => l.id === selectedLessonId)
  );
  const activeLesson = allLessons[activeIndex];

  useEffect(() => {
    setIsPlaying(false);
    setElapsedSeconds(0);
    if (activeLesson) {
      setNoteDraft(progress.lessonNotes[activeLesson.id] ?? '');
    }
  }, [activeLesson?.id]);

  useEffect(() => {
    if (!isPlaying || !activeLesson) return;
    const totalSec = activeLesson.durationMinutes * 60;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, activeLesson]);

  if (!course || !activeLesson) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-950">Dars topilmadi</h1>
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

  const enrolled = isEnrolled(course.id);
  const instructor = getInstructorById(course.instructorId);
  const completedIds = progress.completedLessonIds[course.id] ?? [];
  const isDone = completedIds.includes(activeLesson.id);
  const progressPct = getCourseProgressPercent(course.id);
  const totalSeconds = activeLesson.durationMinutes * 60;
  const playPct = totalSeconds > 0 ? Math.min(100, (elapsedSeconds / totalSeconds) * 100) : 0;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!enrolled) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-950">{course.title}</h1>
        <p className="mt-3 text-sm text-slate-600">
          Ushbu dars interfeysini ochish va o‘zlashtirish jarayonini saqlash uchun kursga
          yozilishingiz kerak.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => enrollInCourse(course.id)}
            className="rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Kursga yozilish
          </button>
          <button
            type="button"
            onClick={() => navigate('course-detail', { courseId: course.id })}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800"
          >
            Kurs sahifasiga qaytish
          </button>
        </div>
      </main>
    );
  }

  const prevLesson = activeIndex > 0 ? allLessons[activeIndex - 1] : null;
  const nextLesson = activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : null;

  return (
    <main className="bg-slate-50/70 pb-14">
      {/* Top Classroom Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('course-detail', { courseId: course.id })}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:border-slate-400 whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kurs sahifasi
            </button>
            <h1 className="truncate font-display text-sm font-bold text-slate-950 sm:text-base">
              {course.title}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span>Jarayon:</span>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-violet-700 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono font-semibold text-slate-950 tabular-nums">
                {progressPct}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('quiz', { courseId: course.id })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700 whitespace-nowrap"
            >
              <Award className="h-3.5 w-3.5" />
              Yakuniy test
            </button>
          </div>
        </div>
      </div>

      {/* 2-Zone Classroom Layout */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left / Main Stage (65%) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Simulated Video / Lecture Presentation Stage */}
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-sm">
              <div className="relative flex aspect-video flex-col justify-between p-6 sm:p-8">
                <img
                  src={course.coverImage}
                  alt={activeLesson.title}
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
                />
                <div className="relative z-10 flex items-center justify-between text-xs text-violet-300">
                  <span>
                    {activeIndex + 1}-dars / {allLessons.length}
                  </span>
                  <span className="font-mono tabular-nums">
                    {activeLesson.type === 'video'
                      ? 'Videoma’ruza'
                      : activeLesson.type === 'matn'
                        ? 'Interaktiv konspekt'
                        : 'Amaliy laboratoriya'}
                  </span>
                </div>

                <div className="relative z-10 my-auto max-w-2xl">
                  <h2 className="font-display text-balance text-xl font-bold text-white sm:text-2xl">
                    {activeLesson.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">{activeLesson.summary}</p>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
                  <span>O‘qituvchi: {instructor.fullName}</span>
                  <span className="font-mono tabular-nums">
                    {formatTimer(elapsedSeconds)} / {formatTimer(totalSeconds)}
                  </span>
                </div>
              </div>

              {/* Player Controls Bar */}
              <div className="border-t border-slate-800 bg-slate-900 px-5 py-3">
                <div
                  className="mb-3 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-slate-800"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    setElapsedSeconds(Math.round(ratio * totalSeconds));
                  }}
                >
                  <div
                    className="h-full bg-violet-500 transition-all"
                    style={{ width: `${playPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex h-9 items-center gap-2 rounded-lg bg-violet-600 px-4 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          Pauza
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          Darsni boshlash
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setElapsedSeconds(0);
                      }}
                      aria-label="Boshidan boshlash"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
                    className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                      isDone
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-600 bg-slate-800 text-white hover:border-violet-400'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isDone ? 'Yakunlangan' : 'Yakunlangan deb belgilash'}
                  </button>
                </div>
              </div>
            </div>

            {/* Structured Lesson Content */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-slate-950">Dars konspekti</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {activeLesson.readingContent.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-slate-200 pt-6">
                <h4 className="font-display text-base font-bold text-slate-950">
                  Asosiy xulosalar
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {activeLesson.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practice Task + Persistent Student Notes */}
              <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                  <FileText className="h-4 w-4 text-violet-700" />
                  Amaliy topshiriq va shaxsiy qaydlar
                </div>
                <p className="mt-2 text-sm text-slate-600">{activeLesson.practiceTask}</p>

                <textarea
                  rows={4}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Dars bo‘yicha shaxsiy qaydlar, formulalar yoki savollaringizni shu yerga yozing..."
                  className="mt-3 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => saveLessonNote(activeLesson.id, noteDraft)}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Qaydlarni saqlash
                  </button>

                  <div className="flex items-center gap-2">
                    {prevLesson && (
                      <button
                        type="button"
                        onClick={() =>
                          navigate('lesson', { courseId: course.id, lessonId: prevLesson.id })
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-slate-950"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Oldingi dars
                      </button>
                    )}
                    {nextLesson ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (!isDone) toggleLessonComplete(course.id, activeLesson.id, true);
                          navigate('lesson', { courseId: course.id, lessonId: nextLesson.id });
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-800"
                      >
                        Keyingi dars
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (!isDone) toggleLessonComplete(course.id, activeLesson.id, true);
                          navigate('quiz', { courseId: course.id });
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-800"
                      >
                        Yakuniy testga o‘tish
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Module & Lesson Navigation (35%) */}
          <aside className="lg:col-span-4">
            <div className="sticky top-20 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-5 py-4">
                <h3 className="font-display text-base font-bold text-slate-950">Kurs mundarijasi</h3>
                <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  {completedIds.length} / {allLessons.length} ta dars yakunlandi
                </p>
              </div>

              <div className="max-h-[70vh] divide-y divide-slate-200 overflow-y-auto">
                {course.curriculum.map((mod) => (
                  <div key={mod.id} className="p-4">
                    <div className="mb-2 text-xs font-bold text-slate-950">{mod.title}</div>
                    <div className="space-y-1">
                      {mod.lessons.map((les) => {
                        const isCurrent = les.id === activeLesson.id;
                        const lesDone = completedIds.includes(les.id);
                        return (
                          <button
                            key={les.id}
                            type="button"
                            onClick={() =>
                              navigate('lesson', { courseId: course.id, lessonId: les.id })
                            }
                            className={`flex w-full items-start gap-2.5 rounded-lg p-2.5 text-left transition-colors ${
                              isCurrent
                                ? 'bg-violet-50 text-violet-950'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {lesDone ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            ) : (
                              <Circle
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isCurrent ? 'text-violet-700' : 'text-slate-300'
                                }`}
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-medium leading-snug">{les.title}</div>
                              <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                                {les.durationMinutes} daq
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
