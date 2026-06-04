import { createServerSupabaseClient } from './supabase'

export async function getServerSession() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function requireAuth() {
  const user = await getServerSession()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}
