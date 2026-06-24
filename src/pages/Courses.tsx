import { useState } from 'react'
import { Check, ChevronDown, Lock, Play, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { courses } from '../data/mockData'
import { Icon } from '../components/Icon'
import { Card, Chip, ProgressBar } from '../components/ui'
import { cx } from '../lib/cx'

const LEVEL_STYLES: Record<string, string> = {
  Débutant: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
  Intermédiaire: 'bg-amber-500/15 text-amber-500 dark:text-amber-400',
  Avancé: 'bg-rose-500/15 text-rose-500 dark:text-rose-400',
}

export function Courses() {
  const { completedLessons, toggleLesson } = useApp()
  const [open, setOpen] = useState<string | null>(courses[0].id)

  const totalLessons = courses.reduce((s, c) => s + c.lessons.length, 0)
  const doneLessons = courses.reduce(
    (s, c) => s + c.lessons.filter((l) => completedLessons.includes(l.id)).length,
    0,
  )

  return (
    <div className="space-y-5">
      {/* Overall progress */}
      <Card className="animate-rise !rounded-[28px] !border-0 bg-gradient-to-br from-emerald-600 to-teal-600 text-white">
        <p className="text-sm text-white/80">Ta progression d’apprentissage</p>
        <p className="mt-1 text-2xl font-black">
          {doneLessons}/{totalLessons} leçons
        </p>
        <div className="mt-3">
          <ProgressBar value={totalLessons ? doneLessons / totalLessons : 0} gradient="from-amber-300 to-amber-400" />
        </div>
      </Card>

      {/* Course list */}
      <div className="space-y-3">
        {courses.map((course) => {
          const done = course.lessons.filter((l) => completedLessons.includes(l.id)).length
          const ratio = done / course.lessons.length
          const isOpen = open === course.id
          const courseXp = course.lessons.reduce((s, l) => s + l.xp, 0)

          return (
            <Card key={course.id} className="!p-0">
              <button
                onClick={() => setOpen(isOpen ? null : course.id)}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <div className={cx('grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white', course.color)}>
                  <Icon name={course.icon} className="size-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-bold text-slate-800 dark:text-white">{course.title}</p>
                    {ratio === 1 && <Check className="size-4 shrink-0 text-emerald-500" />}
                  </div>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{course.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Chip className={LEVEL_STYLES[course.level]}>{course.level}</Chip>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {done}/{course.lessons.length} • {courseXp} XP
                    </span>
                  </div>
                  <div className="mt-2">
                    <ProgressBar value={ratio} height="h-1.5" gradient={course.color} shimmer={false} />
                  </div>
                </div>
                <ChevronDown
                  className={cx('size-5 shrink-0 text-slate-400 transition-transform', isOpen && 'rotate-180')}
                />
              </button>

              {/* Lessons */}
              {isOpen && (
                <div className="space-y-1 border-t border-slate-100 px-3 pb-3 pt-2 dark:border-white/5">
                  {course.lessons.map((lesson, idx) => {
                    const lessonDone = completedLessons.includes(lesson.id)
                    const prevDone = idx === 0 || completedLessons.includes(course.lessons[idx - 1].id)
                    const locked = !lessonDone && !prevDone
                    return (
                      <button
                        key={lesson.id}
                        disabled={locked}
                        onClick={() => toggleLesson(lesson.id, lesson.xp, lesson.title)}
                        className={cx(
                          'flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition',
                          locked ? 'opacity-50' : 'hover:bg-slate-100 dark:hover:bg-white/5',
                        )}
                      >
                        <span
                          className={cx(
                            'grid size-8 shrink-0 place-items-center rounded-full text-white',
                            lessonDone
                              ? 'bg-emerald-500'
                              : locked
                                ? 'bg-slate-300 dark:bg-white/10'
                                : 'bg-brand-500',
                          )}
                        >
                          {lessonDone ? (
                            <Check className="size-4" />
                          ) : locked ? (
                            <Lock className="size-3.5" />
                          ) : (
                            <Play className="size-3.5 fill-current" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={cx('block truncate text-sm font-semibold', lessonDone ? 'text-slate-400 line-through dark:text-slate-500' : 'text-slate-700 dark:text-slate-200')}>
                            {lesson.title}
                          </span>
                          <span className="text-xs text-slate-400">{lesson.duration}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-0.5 text-xs font-bold text-amber-500 dark:text-amber-400">
                          <Zap className="size-3 fill-current" />
                          {lesson.xp}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
