'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import { EventCard } from '@/components/events/event-card'
import { Spinner } from '@/components/ui/spinner'
import { Button } from '@/components/ui/button'
import { api, ApiError } from '@/lib/api'
import { Event } from '@/types/api'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [enrollingId, setEnrollingId] = useState<string | null>(null)
  const { user, token } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const fetchEvents = async () => {
    try {
      setIsLoading(true)
      const data = await api.getEvents()
      setEvents(data)
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleEnroll = async (eventId: string) => {
    if (!user) {
      router.push('/login?next=/events')
      return
    }

    try {
      setEnrollingId(eventId)
      await api.enrollInEvent(eventId, token)
      toast({
        title: 'Inscrição realizada',
        description: 'Atualize o painel "Meus Eventos" para ver o status.',
      })
    } catch (err) {
      const apiError = err as ApiError
      toast({
        title: 'Não foi possível inscrever-se',
        description: apiError.message,
      })
    } finally {
      setEnrollingId(null)
    }
  }

  return (
    <main className="container space-y-12 pt-32 pb-20">
      <header className="max-w-2xl space-y-4">
        <p className="font-mono text-sm text-primary">Agenda</p>
        <h1 className="text-4xl font-sentient">Eventos do ConectaTech Summit</h1>
        <p className="text-muted-foreground">
          Explore experiências imersivas em tecnologia, negócios e inovação. Atualizamos esta
          lista em tempo real com base nos eventos publicados pelo time de programação.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={fetchEvents} disabled={isLoading}>
            Atualizar lista
          </Button>
          <Button onClick={() => router.push(user ? '/dashboard' : '/register')}>
            {user ? 'Ir para o dashboard' : 'Criar conta'}
          </Button>
        </div>
      </header>

      {isLoading && (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Spinner className="size-8" />
        </div>
      )}

      {!isLoading && error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6">
          <p className="font-semibold text-red-400">Não foi possível carregar os eventos.</p>
          <p className="text-sm text-red-300">{error}</p>
        </div>
      )}

      {!isLoading && !error && events.length === 0 && (
        <div className="rounded-xl border border-dashed border-border/60 p-10 text-center">
          <p className="text-lg font-semibold">Ainda não temos eventos publicados.</p>
          <p className="text-muted-foreground">Volte mais tarde ou crie uma conta para receber alertas.</p>
        </div>
      )}

      <section className="grid gap-6 md:grid-cols-2">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onEnroll={handleEnroll}
            isEnrolling={enrollingId === event.id}
          />
        ))}
      </section>
    </main>
  )
}
