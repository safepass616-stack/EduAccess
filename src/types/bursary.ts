export type BursaryStatus = 'OPEN' | 'CLOSING_SOON' | 'CLOSED'
export type ApplicationStatus = 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'

export interface Bursary {
  id: string
  title: string
  provider: string
  description: string
  amount?: number | null
  deadline: Date
  status: BursaryStatus
  category: string
  level: string
  requirements?: string | null
  applyUrl?: string | null
  provinces: string[]
  createdAt: Date
}

export interface Application {
  id: string
  userId: string
  bursaryId: string
  status: ApplicationStatus
  notes?: string | null
  submittedAt?: Date | null
  bursary?: Bursary
}

export type BursaryCategory = 'STEM' | 'Arts' | 'Business' | 'Law' | 'Health' | 'Education' | 'Agriculture' | 'Any'
export type BursaryLevel = 'University' | 'TVET' | 'Postgrad' | 'Any'
