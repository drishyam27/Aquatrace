import { useEffect, useRef, useState } from 'react'
import { Check, Download, X } from 'lucide-react'
import type { Vessel } from '../data'
import { MonoLabel } from './ui'

export function DossierModal({ vessel, onClose }: { vessel: Vessel; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [exported, setExported] = useState(false)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[rgba(17,17,17,0.84)]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        className="animate-pop relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto border-2 border-stark bg-cream p-6 shadow-brut-lg"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block bg-darknavy px-2 py-[3px] font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-skyblue">
              Demo Dossier
            </span>
            <h2 id="dossier-title" className="mt-2 font-display text-[24px] font-extrabold tracking-[-0.02em] text-stark">
              Incident Analysis Report #1734A
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-stark bg-stark text-cream transition-colors hover:bg-crimson"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 border-2 border-stark bg-white sm:grid-cols-2">
          <div className="border-b-2 border-stark p-4 sm:border-r-2 sm:border-b-0">
            <MonoLabel>SAR Radar Extent</MonoLabel>
            <div className="mt-1.5 font-display text-[28px] font-extrabold text-stark">14.5 <span className="font-mono text-[14px] text-skyblue">sq. km</span></div>
            <p className="mt-1 font-mono text-[11px] text-[#4B5563]">Sentinel-1A · VV backscatter dampening −8.2 dB</p>
          </div>
          <div className="p-4">
            <MonoLabel>Highest-Ranked Vessel</MonoLabel>
            <div className="mt-1.5 font-display text-[22px] font-bold text-darknavy">{vessel.name}</div>
            <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-[#4B5563]">
              IMO {vessel.imo}
              <span className={`border border-stark px-1.5 font-bold ${vessel.level === 'high' ? 'bg-crimson text-white' : vessel.level === 'med' ? 'bg-amber text-stark' : 'bg-muted text-stark'}`}>
                {vessel.confidence}% Confidence
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 border-2 border-stark bg-white p-4">
          <MonoLabel>Trajectory Log</MonoLabel>
          <p className="mt-2 font-sans text-[14px] leading-[1.6] text-slate">
            Spatio-temporal back-projection of the slick drift model places the discharge origin at{' '}
            <b className="text-stark">03:45 UTC</b>, approximately 47 minutes before the Sentinel-1 acquisition. AIS
            records show {vessel.name} ({vessel.type.toLowerCase()}, {vessel.speed} kts) transiting the origin polygon
            within that window, with <b className="text-stark">98% wind drift alignment</b> between the observed slick
            axis and the vessel's reported heading.
          </p>
          <ol className="mt-3 grid grid-cols-1 gap-1 border-t border-stark/20 pt-3 font-mono text-[11px] text-[#4B5563] sm:grid-cols-3">
            <li><b className="text-stark">03:45</b> · Origin back-projected</li>
            <li><b className="text-stark">04:32</b> · SAR pass, slick detected</li>
            <li><b className="text-stark">04:51</b> · AIS correlation ranked</li>
          </ol>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="btn-brut bg-white px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-stark">
            Close Window
          </button>
          <button
            type="button"
            onClick={() => setExported(true)}
            className="btn-brut flex items-center justify-center gap-2 bg-skyblue px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-stark"
          >
            {exported ? <Check size={15} /> : <Download size={15} />}
            {exported ? 'Dossier Queued (Demo)' : 'Export Dossier (Demo)'}
          </button>
        </div>
      </div>
    </div>
  )
}
