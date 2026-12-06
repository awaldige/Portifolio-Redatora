
import { createSupabaseServerClient } from './server'

export type AdminRole = 'admin' | 'viewer'

export async function getAdminRole(): Promise<AdminRole | null> {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase.auth.getClaims()

  if (error || !data?.claims) {
    return null
  }

  const appMetadata = data.claims.app_metadata as
    | { role?: string }
    | undefined

  const role = appMetadata?.role

  if (role === 'admin' || role === 'viewer') {
    return role
  }

  return null
}

export async function isAdmin(): Promise<boolean> {
  return (await getAdminRole()) === 'admin'
}
