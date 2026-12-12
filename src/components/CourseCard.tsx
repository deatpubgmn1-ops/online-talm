import { useState } from 'react';
import { BookOpen, Heart, Star } from 'lucide-react';
import { formatUzsPrice } from '../data/courses';
import { getInstructorById } from '../data/instructors';
import { useEduspace } from '../context/EduspaceContext';
import { Course } from '../types/lms';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { navigate, isFavorite, toggleFavorite, isEnrolled, getCourseProgressPercent } =
    useEduspace();
  const [imgError, setImgError] = useState(false);

  const instructor = getInstructorById(course.instructorId);
  const favorite = isFavorite(course.id);
  const enrolled = isEnrolled(course.id);
  const progressPct = enrolled ? getCourseProgressPercent(course.id) : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300">
      {/* 4:3 Cover Image with Resilient Fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <img
            src={course.coverImage}
            alt={course.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-violet-950 p-6 text-center text-white">
            <BookOpen className="mb-2 h-7 w-7 text-violet-300" />
            <span className="font-display text-sm font-semibold">{course.category}</span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(course.id);
          }}
          aria-label={favorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
          className={`absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            favorite
              ? 'border-violet-600 bg-violet-700 text-white'
              : 'border-slate-200 bg-white/95 text-slate-700 hover:border-violet-300 hover:text-violet-700'
          }`}
        >
          <Heart className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Clean Unboxed Metadata */}
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
          <span className="text-violet-700">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span>{course.level}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.durationHours} soat</span>
        </div>

        <h3 className="font-display text-base font-bold leading-snug text-slate-950">
          <button
            type="button"
            onClick={() => navigate('course-detail', { courseId: course.id })}
            className="text-left transition-colors hover:text-violet-700"
          >
            {course.title}
          </button>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {course.shortDescription}
        </p>

        {/* Instructor & Rating */}
        <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-600">
          <button
            type="button"
            onClick={() => navigate('instructors', { instructorId: instructor.id })}
            className="truncate font-medium text-slate-700 hover:text-violet-700 hover:underline"
          >
            {instructor.fullName}
          </button>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono font-medium text-slate-800 tabular-nums">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {course.rating.toFixed(1)}
          </span>
        </div>

        {/* Enrolled Progress Bar if active */}
        {enrolled && (
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs text-slate-600">
              <span>O‘zlashtirish</span>
              <span className="font-mono font-semibold text-violet-700 tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-violet-700 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Footer Price + Primary Action */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
            {formatUzsPrice(course.priceUzs)}
          </span>
          <button
            type="button"
            onClick={() =>
              enrolled
                ? navigate('lesson', { courseId: course.id })
                : navigate('course-detail', { courseId: course.id })
            }
            className="rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-700 whitespace-nowrap shrink-0"
          >
            {enrolled ? 'Davom ettirish' : 'Batafsil'}
          </button>
        </div>
      </div>
    </article>
  );
}
