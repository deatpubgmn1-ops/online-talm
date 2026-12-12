import { Heart } from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useEduspace } from '../context/EduspaceContext';
import { CourseCard } from './CourseCard';

export function FavoritesView() {
  const { progress, navigate } = useEduspace();

  const favoriteCourses = progress.favoriteCourseIds
    .map((id) => getCourseById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950">
            Sevimli kurslar
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Keyinroq o‘rganish yoki solishtirish uchun saqlab qo‘ygan kurslaringiz ro‘yxati.
          </p>
        </div>
        <div className="font-mono text-sm font-medium text-slate-700 tabular-nums">
          Saqlangan: {favoriteCourses.length} ta kurs
        </div>
      </div>

      {favoriteCourses.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="font-display mt-4 text-xl font-bold text-slate-950">
            Sevimlilar ro‘yxati bo‘sh
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Katalogdagi istalgan kurs kartasidagi yurak belgisini bosib, o‘zingizga yoqqan
            kurslarni shu yerga saqlab qo‘yishingiz mumkin.
          </p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-6 rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Kurslarni ko‘rish
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {favoriteCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </main>
  );
}
