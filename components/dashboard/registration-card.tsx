import { CalendarClock, CircleCheck, CircleX } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Registration } from '@/types/api'

const creationFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

type RegistrationCardProps = {
  registration: Registration
  onCancel: (id: string) => void
  isCancelling?: boolean
}

const statusMap = {
  PENDENTE: {
    label: 'Pendente',
    variant: 'outline' as const,
  },
  CONFIRMADA: {
    label: 'Confirmada',
    variant: 'default' as const,
  },
  CANCELADA: {
    label: 'Cancelada',
    variant: 'destructive' as const,
  },
}

export function RegistrationCard({ registration, onCancel, isCancelling }: RegistrationCardProps) {
  const event = registration.event
  const status = statusMap[registration.status]

  return (
    <Card className="bg-white/5">
      <CardHeader>
        <div>
          <CardTitle>{event?.title ?? 'Evento'}</CardTitle>
          <CardDescription>{event?.location}</CardDescription>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <CalendarClock className="size-4" />
          Inscrito em {creationFormatter.format(new Date(registration.createdAt))}
        </p>
        {event?.startDate && event?.endDate && (
          <p>
            Evento: {creationFormatter.format(new Date(event.startDate))} –{' '}
            {creationFormatter.format(new Date(event.endDate))}
          </p>
        )}
        <div className="flex flex-wrap gap-2 text-xs">
          {registration.status === 'CONFIRMADA' && (
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <CircleCheck className="size-4" /> Vaga garantida
            </span>
          )}
          {registration.status === 'PENDENTE' && (
            <span className="inline-flex items-center gap-1 text-yellow-300">
              <CalendarClock className="size-4" /> Aguardando confirmação
            </span>
          )}
          {registration.status === 'CANCELADA' && (
            <span className="inline-flex items-center gap-1 text-red-300">
              <CircleX className="size-4" /> Cancelada
            </span>
          )}
        </div>
        {registration.status !== 'CANCELADA' && (
          <Button
            variant="outline"
            className="border-red-500 text-red-500 hover:bg-red-500/10"
            onClick={() => onCancel(registration.id)}
            disabled={isCancelling}
          >
            {isCancelling ? 'Cancelando...' : 'Cancelar inscrição'}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
