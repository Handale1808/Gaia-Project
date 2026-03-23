// src/app/login/page.tsx

import LoginForm from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm p-6 flex flex-col gap-6">
        <h1 className="text-xl font-semibold">Welcome</h1>
        <LoginForm />
      </div>
    </main>
  )
}