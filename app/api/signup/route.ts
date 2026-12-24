import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { createAdminClient } from '@/utils/supabase/admin'

export const runtime = 'edge'

export async function POST(request: NextRequest) {
  const { email, password } = await request.json() as { email: string, password: string }
  const supabase = createClient()
  const { data: signUpData, error } = await supabase.auth.signUp({ email, password })
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
  // 注册成功后写入 profile（使用管理客户端，避免启用邮箱确认时无会话导致 RLS 拦截）
  if (signUpData.user) {
    const admin = createAdminClient()
    await admin.from('profiles').insert({
      id: signUpData.user.id,
      username: email.split('@')[0],
    })
  }
  return NextResponse.json({ success: true })
}