
import { createSupabaseServerClient } from './server'

export async function isAdmin(): Promise<boolean> {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase.auth.getClaims()

  if (error || !data?.claims) {
    return false
  }

  const appMetadata = data.claims.app_metadata as
    | { role?: string }
    | undefined

  return appMetadata?.role === 'admin'
}
