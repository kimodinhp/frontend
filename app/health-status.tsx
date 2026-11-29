'use client'

import { useEffect, useState } from 'react'
import { fetchHealth } from '@/lib/health'

export function HealthStatus() {
  const [status, setStatus] = useState('CHECKING')
  const [detail, setDetail] = useState('')

  useEffect(() => {
    let cancelled = false

    fetchHealth()
      .then((payload) => {
        if (cancelled) return
        setStatus(payload.status)
        setDetail([payload.app, payload.version].filter(Boolean).join(' '))
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setStatus('DOWN')
        setDetail(error instanceof Error ? error.message : String(error))
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <strong data-testid="health-status">{status}</strong>
      {detail ? <span className="detail"> ({detail})</span> : null}
    </>
  )
}
