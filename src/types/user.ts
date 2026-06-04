export type UserRole = 'STUDENT' | 'MENTOR' | 'ADMIN'

export interface UserProfile {
  id: string
  supabaseId: string
  email: string
  name: string
  avatar?: string | null
  role: UserRole
  province?: string | null
  institution?: string | null
  studyYear?: number | null
  fieldOfStudy?: string | null
  bio?: string | null
  xp: number
  level: number
  streak: number
  createdAt: Date
}

export interface BadgeWithDetails {
  id: string
  name: string
  description: string
  icon: string
  earnedAt: Date
}
