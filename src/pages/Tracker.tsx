import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { navigate } from '../router'

export default function Tracker() {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data === 'go-dashboard') {
        navigate('/')
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden bg-white">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="btn-brut fixed left-[72px] top-4 z-[9999] hidden items-center gap-1.5 bg-white px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-stark md:flex"
      >
        <ArrowLeft size={14} strokeWidth={2.5} /> Dashboard
      </button>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="btn-brut fixed left-2 top-[68px] z-[9999] flex items-center gap-1 bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-stark md:hidden"
      >
        <ArrowLeft size={13} strokeWidth={2.5} /> Dashboard
      </button>

      <iframe
        src="/tracker.html"
        title="ShipTrack — Live AIS Vessel Tracker"
        className="block h-screen w-screen border-none"
      />
    </div>
  )
}
