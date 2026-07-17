import { createContext, useContext, useEffect, useState } from 'react'

const ReservationContext = createContext(null)
const STORAGE_KEY = 'thistle-reservation-v1'

export function ReservationProvider({ children }) {
  const [details, setDetails] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : { date: '', time: '', guests: 2, name: '', email: '', notes: '' }
    } catch {
      return { date: '', time: '', guests: 2, name: '', email: '', notes: '' }
    }
  })
  const [isOpen, setIsOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(details))
    } catch {
      // ignore
    }
  }, [details])

  function updateDetails(patch) {
    setDetails((d) => ({ ...d, ...patch }))
  }

  function open() {
    setConfirmed(false)
    setIsOpen(true)
  }

  function confirm() {
    setConfirmed(true)
  }

  const value = { details, updateDetails, isOpen, setIsOpen, open, confirmed, confirm }

  return <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>
}

export function useReservation() {
  const ctx = useContext(ReservationContext)
  if (!ctx) throw new Error('useReservation must be used within a ReservationProvider')
  return ctx
}
