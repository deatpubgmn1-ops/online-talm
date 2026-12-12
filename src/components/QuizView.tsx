import { useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useEduspace } from '../context/EduspaceContext';
import { QuizAttempt } from '../types/lms';

export function QuizView() {
  const {
    selectedCourseId,
    navigate,
    isEnrolled,
    enrollInCourse,
    progress,
    submitQuizAttempt,
  } = useEduspace();

  const course = getCourseById(selectedCourseId);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<QuizAttempt | null>(
    course ? progress.quizAttempts[course.id] ?? null : null
  );

  if (!course) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-950">Test topilmadi</h1>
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

  if (!enrolled) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-950">{course.title}</h1>
        <p className="mt-2 text-sm text-slate-600">
          Yakuniy testni topshirish va sertifikat olish uchun avval kursga yoziling.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => enrollInCourse(course.id)}
            className="rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Kursga yozilish
          </button>
          <button
            type="button"
            onClick={() => navigate('course-detail', { courseId: course.id })}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800"
          >
            Ortga
          </button>
        </div>
      </main>
    );
  }

  const questions = course.quiz;
  const allAnswered = questions.every((_, idx) => selectedAnswers[idx] !== undefined);

  const handleSubmit = () => {
    const answerArray = questions.map((_, idx) => selectedAnswers[idx] ?? -1);
    const attempt = submitQuizAttempt(course.id, answerArray);
    setSubmittedAttempt(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setSubmittedAttempt(null);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('lesson', { courseId: course.id })}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950"
      >
        <ArrowLeft className="h-4 w-4" />
        Dars oynasiga qaytish
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold text-violet-700">{course.category}</p>
          <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-950">
            Yakuniy nazorat testi: {course.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sertifikat olish uchun kamida 80% (5 ta savoldan kamida 4 tasi) to‘g‘ri javob
            topishingiz kerak.
          </p>
        </div>

        {/* Result Banner */}
        {submittedAttempt && (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              submittedAttempt.passed
                ? 'border-emerald-200 bg-emerald-50/70'
                : 'border-amber-200 bg-amber-50/70'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                {submittedAttempt.passed ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                ) : (
                  <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
                )}
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Natija: {submittedAttempt.scorePercent}% ({submittedAttempt.correctCount}/
                    {submittedAttempt.totalQuestions} to‘g‘ri javob)
                  </h2>
                  <p className="mt-1 text-sm text-slate-700">
                    {submittedAttempt.passed
                      ? "Tabriklaymiz! Siz yakuniy testdan muvaffaqiyatli o‘tdingiz va rasmiy sertifikatga ega bo‘ldingiz."
                      : "O‘tish bali (80%) to‘planmadi. Mavzularni takrorlab, testni qayta topshirishingiz mumkin."}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                {submittedAttempt.passed && (
                  <button
                    type="button"
                    onClick={() => navigate('certificates')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-800"
                  >
                    <Award className="h-4 w-4" />
                    Sertifikatni ko‘rish
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-950"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Qayta topshirish
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="mt-7 space-y-6">
          {questions.map((q, qIdx) => {
            const chosen = selectedAnswers[qIdx];
            const showReview = submittedAttempt !== null;
            return (
              <div key={q.id} className="rounded-xl border border-slate-200 p-5">
                <div className="font-display text-base font-bold text-slate-950">
                  {qIdx + 1}. {q.question}
                </div>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrect = q.correctIndex === optIdx;

                    let stateStyle = 'border-slate-200 bg-white hover:border-slate-400';
                    if (showReview && chosen !== undefined) {
                      if (isCorrect) {
                        stateStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isSelected && !isCorrect) {
                        stateStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                      }
                    } else if (isSelected) {
                      stateStyle = 'border-violet-700 bg-violet-50/70 text-slate-950';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={showReview}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                        }
                        className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${stateStyle}`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-500">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {showReview && (
                  <p className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                    Izoh: {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {!submittedAttempt && (
          <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
            <span className="text-sm text-slate-600 tabular-nums">
              Belgilandi: {Object.keys(selectedAnswers).length} / {questions.length}
            </span>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-40 hover:bg-violet-800"
            >
              Testni yakunlash va tekshirish
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
