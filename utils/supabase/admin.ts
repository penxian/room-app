import { createClient } from '@supabase/supabase-js'

/**
 * 服务端管理客户端（Service Role）。
 * 仅可在服务端/Edge 运行时使用，拥有绕过 RLS 的管理员权限，
 * 用于 `/api/users` 等需要 `auth.admin.*` 的接口。
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}
