import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function LandingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) redirect('/start')

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center flex flex-col gap-4">
        <h1 className="text-3xl font-semibold">Welcome</h1>
        <div className="flex gap-3 justify-center">
          <a href="/login" className="bg-black text-white text-sm px-4 py-2 rounded">
            Sign in
          </a>
          <a href="/login" className="bg-gray-100 text-sm px-4 py-2 rounded">
            Create account
          </a>
        </div>
      </div>
    </main>
  )
}