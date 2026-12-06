
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setErrorMessage('')

    const supabase = createSupabaseBrowserClient()

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error || !data.user) {
      setErrorMessage('E-mail ou senha inválidos.')
      setLoading(false)
      return
    }

    const role = data.user.app_metadata?.role

    if (role !== 'admin') {
      await supabase.auth.signOut()
      setErrorMessage('Esta conta não possui permissão de administrador.')
      setLoading(false)
      return
    }

    await supabase.auth.refreshSession()

    router.replace('/admin/dashboard')
    router.refresh()
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f3ee] px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#244b3c] text-2xl text-white shadow-lg">
            A
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a8255]">
            Área administrativa
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#244b3c]">
            Painel de controle
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#68756c]">
            Acesse sua conta para gerenciar os projetos demonstrativos do portfólio.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e7e2d8] bg-white p-8 shadow-xl shadow-[#244b3c]/5 sm:p-10">
          <div className="mb-7">
            <h2 className="text-xl font-semibold text-[#263b31]">
              Bem-vindo de volta
            </h2>
            <p className="mt-2 text-sm text-[#879087]">
              Informe seus dados de acesso.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#45564b]"
              >
                E-mail
              </label>

              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="seu@email.com"
                className="w-full rounded-xl border border-[#e3e6df] bg-[#fbfcfa] px-4 py-3 text-sm text-[#263b31] outline-none transition focus:border-[#9a8255] focus:ring-2 focus:ring-[#9a8255]/15"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#45564b]"
              >
                Senha
              </label>

              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Digite sua senha"
                className="w-full rounded-xl border border-[#e3e6df] bg-[#fbfcfa] px-4 py-3 text-sm text-[#263b31] outline-none transition focus:border-[#9a8255] focus:ring-2 focus:ring-[#9a8255]/15"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#244b3c] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#193a2e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Verificando acesso...' : 'Entrar no painel'}
            </button>
          </form>
        </div>

        <p className="mt-7 text-center text-xs text-[#92988f]">
          AW TECHNOLOGY · Ambiente administrativo demonstrativo
        </p>
      </div>
    </main>
  )
}
