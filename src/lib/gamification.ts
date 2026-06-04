export const XP_REWARDS = {
  COMPLETE_MODULE: 50,
  COMPLETE_COURSE: 200,
  SUBMIT_APPLICATION: 100,
  DAILY_LOGIN: 10,
  COMPLETE_PROFILE: 75,
  FIRST_BURSARY: 150,
  STREAK_7: 100,
  STREAK_30: 500,
} as const

export function xpToLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

export function xpForNextLevel(level: number): number {
  return Math.pow(level, 2) * 100
}

export function getLevelTitle(level: number): string {
  const titles = ['Newcomer', 'Explorer', 'Learner', 'Scholar', 'Achiever', 'Leader', 'Champion', 'Legend']
  return titles[Math.min(level - 1, titles.length - 1)]
}
