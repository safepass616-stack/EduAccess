import { z } from 'zod'

export const RegisterSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
})

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
})

export const OnboardingSchema = z.object({
  province: z.string().min(1, 'Province is required'),
  institution: z.string().optional(),
  studyYear: z.number().int().min(1).max(6).optional(),
  fieldOfStudy: z.string().optional(),
  bio: z.string().max(500).optional(),
})

export const BursaryFilterSchema = z.object({
  category: z.string().optional(),
  level: z.string().optional(),
  province: z.string().optional(),
  status: z.enum(['OPEN', 'CLOSING_SOON', 'CLOSED']).optional(),
  search: z.string().optional(),
})

export const AIMessageSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string(),
    })
  ),
})

export type RegisterInput = z.infer<typeof RegisterSchema>
export type LoginInput = z.infer<typeof LoginSchema>
export type OnboardingInput = z.infer<typeof OnboardingSchema>
export type BursaryFilterInput = z.infer<typeof BursaryFilterSchema>
export type AIMessageInput = z.infer<typeof AIMessageSchema>
