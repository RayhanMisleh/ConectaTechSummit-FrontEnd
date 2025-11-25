'use client'

import { PropsWithChildren, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'

import { useAuth } from '@/hooks/use-auth'
import { Spinner } from '@/components/ui/spinner'

export function AuthGuard({ children }: PropsWithChildren) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !user) {
      const next = encodeURIComponent(pathname ?? '/')
      router.replace(`/login?next=${next}`)
    }
  }, [isLoading, user, router, pathname])

  if (isLoading || !user) {
    return (
      <div className="min-h-[60vh] w-full grid place-items-center">
        <Spinner className="size-8" />
      </div>
    )
  }

  return <>{children}</>
}
