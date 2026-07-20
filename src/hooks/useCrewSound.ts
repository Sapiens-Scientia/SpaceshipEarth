import { useCallback, useRef } from 'react'

export function useCrewSound() {
  const audioContext = useRef<AudioContext | null>(null)

  return useCallback((kind: 'engage' | 'select' | 'complete' = 'select') => {
    if (typeof window === 'undefined') return

    const AudioContextCtor = window.AudioContext
    const context = audioContext.current ?? new AudioContextCtor()
    audioContext.current = context

    const now = context.currentTime
    const gain = context.createGain()
    const oscillator = context.createOscillator()
    const frequencies = {
      engage: 260,
      select: 340,
      complete: 520,
    }

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(frequencies[kind], now)
    oscillator.frequency.exponentialRampToValueAtTime(frequencies[kind] * 1.24, now + 0.09)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + 0.15)
  }, [])
}
