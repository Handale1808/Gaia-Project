// src/app/start/page.tsx

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function StartPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  //if (!user) redirect('/login')

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">You're in</h1>
      </div>
    </main>
  )
}