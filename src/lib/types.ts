export type Cadence = 'daily' | 'weekly' | 'monthly'
export type GoalKind = 'check' | 'effort'

export const COLOR_KEYS = [
  'slate',
  'teal',
  'indigo',
  'amber',
  'rose',
  'emerald',
  'sky',
  'violet',
] as const
export type ColorKey = (typeof COLOR_KEYS)[number]

export const COLORS: Record<ColorKey, string> = {
  slate: '#64748b',
  teal: '#0f766e',
  indigo: '#4f46e5',
  amber: '#b45309',
  rose: '#be123c',
  emerald: '#047857',
  sky: '#0369a1',
  violet: '#6d28d9',
}

export interface Goal {
  id: string
  title: string
  cadence: Cadence
  kind: GoalKind
  color: ColorKey
  createdAt: string
  archived?: boolean
  /** The list this goal belongs to, if any. */
  listId?: string
}

/** A named group of goals, shown as a tab on the home screen. */
export interface GoalList {
  id: string
  name: string
}

/** One logged day for one goal. `date` is YYYY-MM-DD in local time. */
export interface Entry {
  goalId: string
  date: string
  /** 1 for check goals, 1–10 for effort goals. */
  value: number
}

export type ExerciseType = 'weight' | 'bodyweight' | 'cardio'

export const EXERCISE_TYPE_LABEL: Record<ExerciseType, string> = {
  weight: 'Weights',
  bodyweight: 'Bodyweight',
  cardio: 'Cardio',
}

export interface Exercise {
  id: string
  name: string
  type: ExerciseType
  createdAt: string
}

/** One exercise done on one day. Weight is in lb, duration in minutes, distance in miles. */
export interface WorkoutLog {
  id: string
  date: string
  exerciseId: string
  createdAt: string
  weight?: number
  /**
   * Weight per set, for when it changes between sets (e.g. dropping as you tire). Same length as
   * `reps`. When present, `weight` holds the heaviest set.
   */
  setWeights?: number[]
  /** Reps per set; null means the set hasn't been logged yet. */
  reps: (number | null)[]
  minutes?: number
  miles?: number
  /** Set when a routine exercise was skipped for this day, so it stops showing up. */
  skipped?: boolean
}

/**
 * A named workout, such as "Chest day". It is chosen per day, and can optionally repeat on
 * weekdays (0 = Sunday … 6 = Saturday).
 */
export interface Plan {
  id: string
  name: string
  days: number[]
  exerciseIds: string[]
}

export const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6]

export interface Store {
  version: 2
  goals: Goal[]
  lists: GoalList[]
  entries: Entry[]
  exercises: Exercise[]
  workouts: WorkoutLog[]
  plans: Plan[]
  /** Plans chosen for a specific date (YYYY-MM-DD). Overrides the weekday repeat for that date. */
  dayPlans: Record<string, string[]>
}

export const EMPTY_STORE: Store = { version: 2, goals: [], lists: [], entries: [], exercises: [], workouts: [], plans: [], dayPlans: {} }

export const CADENCE_LABEL: Record<Cadence, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
}
