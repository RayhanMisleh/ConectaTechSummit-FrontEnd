'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { RegistrationCard } from '@/components/dashboard/registration-card'
import { api, ApiError } from '@/lib/api'
import { Registration } from '@/types/api'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'

export default function DashboardPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const { user, token, logout } = useAuth()
  const { toast } = useToast()

  const loadRegistrations = useCallback(async () => {
    try {
      setIsLoading(true)
      const data = await api.getRegistrations(token)
      setRegistrations(data)
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadRegistrations()
  }, [loadRegistrations])

  const handleCancel = async (id: string) => {
    try {
      setCancellingId(id)
      await api.cancelRegistration(id, token)
      toast({
        title: 'Inscrição cancelada',
        description: 'Esperamos ver você em outro evento!',
      })
      loadRegistrations()
    } catch (err) {
      const apiError = err as ApiError
      toast({
        title: 'Não foi possível cancelar',
        description: apiError.message,
      })
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <main className="container space-y-12 pt-32 pb-20">
      <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-linear-to-br from-white/10 via-white/5 to-transparent p-8 backdrop-blur">
        <div>
          <p className="font-mono text-sm text-primary">Dashboard</p>
          <h1 className="text-4xl font-sentient">Olá, {user?.name ?? 'participante'} 👋</h1>
          <p className="text-muted-foreground">
            Aqui está um resumo das suas inscrições e eventos confirmados.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/events">Explorar novos eventos</Link>
          </Button>
          <Button variant="secondary" onClick={logout}>
            Terminar sessão
          </Button>
        </div>
      </section>

      {isLoading && (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Spinner className="size-8" />
        </div>
      )}

      {!isLoading && error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6">
          <p className="font-semibold text-red-400">Não foi possível carregar suas inscrições.</p>
          <p className="text-sm text-red-300">{error}</p>
          <Button className="mt-4" variant="outline" onClick={loadRegistrations}>
            Tentar novamente
          </Button>
        </div>
      )}

      {!isLoading && !error && registrations.length === 0 && (
        <div className="rounded-xl border border-dashed border-border/60 p-10 text-center">
          <p className="text-lg font-semibold">Você ainda não se inscreveu em nenhum evento.</p>
          <p className="text-muted-foreground">
            Explore a agenda e salve seus eventos favoritos.
          </p>
          <Button asChild className="mt-6">
            <Link href="/events">Ver eventos</Link>
          </Button>
        </div>
      )}

      <section className="grid gap-6 md:grid-cols-2">
        {registrations.map((registration) => (
          <RegistrationCard
            key={registration.id}
            registration={registration}
            onCancel={handleCancel}
            isCancelling={cancellingId === registration.id}
          />
        ))}
      </section>
    </main>
  )
}
