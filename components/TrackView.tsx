'use client'
import { useEffect } from 'react'
import { track } from '@/lib/track'

// Records one anonymous page-view event per visit session.
export default function TrackView({ name }: { name: string }) {
  useEffect(() => {
    try {
      const key = `seen:${name}`
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {}
    track(name)
  }, [name])
  return null
}
