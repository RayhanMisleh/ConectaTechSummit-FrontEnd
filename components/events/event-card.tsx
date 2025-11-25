import { CalendarDays, MapPin } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Event } from '@/types/api'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

type EventCardProps = {
  event: Event
  isEnrolling?: boolean
  onEnroll?: (eventId: string) => void
}

export function EventCard({ event, onEnroll, isEnrolling }: EventCardProps) {
  const vacancies = `${event.remainingVacancies}/${event.capacity} vagas`
  const dateRange = `${dateFormatter.format(new Date(event.startDate))} - ${dateFormatter.format(new Date(event.endDate))}`

  return (
    <Card className="h-full bg-white/5">
      <CardHeader>
        <div>
          <CardTitle className="text-xl font-semibold">{event.title}</CardTitle>
          <CardDescription>{event.description}</CardDescription>
        </div>
        <CardAction>
          <Badge variant="outline" className="border-primary text-primary">
            {vacancies}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <CalendarDays className="size-4" />
            {dateRange}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4" />
            {event.location}
          </p>
        </div>
        {event.tags && event.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-white/10">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <Button
          className="w-full"
          onClick={() => onEnroll?.(event.id)}
          disabled={isEnrolling || event.remainingVacancies <= 0}
        >
          {event.remainingVacancies <= 0
            ? 'Lista de espera'
            : isEnrolling
              ? 'Inscrevendo...'
              : 'Inscrever-se'}
        </Button>
      </CardContent>
    </Card>
  )
}
