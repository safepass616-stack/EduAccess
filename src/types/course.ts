export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

export interface Course {
  id: string
  title: string
  description: string
  thumbnail?: string | null
  level: CourseLevel
  category: string
  duration: number
  lumaId?: string | null
  featured: boolean
  _count?: { enrollments: number }
}

export interface Module {
  id: string
  courseId: string
  title: string
  order: number
  videoUrl?: string | null
  content?: string | null
  duration: number
}

export interface Enrollment {
  id: string
  courseId: string
  userId: string
  completedAt?: Date | null
  xpEarned: number
  progress: { moduleId: string; completedAt: Date }[]
  course?: Course
}
