import { useMemo, useState } from 'react'
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileCheck,
  FileText,
  Filter,
  Navigation,
  Scale,
  Search,
  ShieldAlert,
  Ship,
  SlidersHorizontal,
  Waves,
  Wind,
  X,
} from 'lucide-react'
import { Nav } from '../components/Nav'
import { Footer } from '../components/Footer'
import { DossierModal } from '../components/DossierModal'
import { Container, LiveDot, Badge, MonoLabel, type Level } from '../components/ui'
import { vessels, levelWord, type Vessel } from '../data'
import { navigate } from '../router'

const cols = [
  'Rank',
  'Vessel / Flag',
  'IMO / MMSI',
  'Ship Type & Ballast',
  'Proximity (CPA)',
  'Transit Time (TCPA)',
  'Drift Match',
  'Attribution Confidence',
  'Legal Dossier',
]

export default function WhoDischarged() {
  const [q, setQ] = useState('')
  const [filterLevel, setFilterLevel] = useState<Level | 'all'>('all')
  const [selectedVessel, setSelectedVessel] = useState<Vessel | null>(null)
  const [activeTab, setActiveTab] = useState<'matrix' | 'physics' | 'legal'>('matrix')

  const filteredRows = useMemo(() => {
    const s = q.trim().toLowerCase()
    return vessels.filter(
      (v) =>
        (filterLevel === 'all' || v.level === filterLevel) &&
        (!s ||
          v.name.toLowerCase().includes(s) ||
          v.imo.includes(s) ||
          v.mmsi.includes(s) ||
          v.flag.toLowerCase().includes(s) ||
          v.type.toLowerCase().includes(s)),
    )
  }, [q, filterLevel])

  const topSuspect = vessels[0] // MV SEAMARINER (94%)

  return (
    <div className="min-h-screen bg-cream font-sans text-stark flex flex-col">
      <Nav />

      {/* Breadcrumb & Case Ribbon */}
      <div className="border-b-2 border-stark bg-white px-4 py-3 shadow-[0_2px_0_#111111]">
        <Container className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-brut flex items-center gap-1.5 bg-cream px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-stark"
            >
              <ArrowLeft size={14} /> Back to Dashboard
            </button>
            <div className="h-5 w-0.5 bg-stark/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold uppercase text-darknavy">
                INVESTIGATION CASE #1734A
              </span>
              <span className="border border-stark bg-crimson px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                MARPOL Annex I Violation
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 border-2 border-stark bg-cream px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-darknavy shadow-brut">
              <LiveDot color="#EF4444" size={8} /> Attributed Suspect Identified
            </span>
            <button
              type="button"
              onClick={() => setSelectedVessel(topSuspect)}
              className="btn-brut flex items-center gap-1.5 bg-skyblue px-3 py-1 font-mono text-[11px] font-bold uppercase text-stark"
            >
              <Download size={13} /> Export Case Packet
            </button>
          </div>
        </Container>
      </div>

      <main className="flex-1 py-8">
        <Container className="space-y-8">
          
          {/* Hero Section */}
          <section className="card-3d bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-stark pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-darknavy">
                <span className="bg-darknavy px-2.5 py-1 text-skyblue">Automated Attribution Engine</span>
                <span>— Spatio-Temporal Trajectory Back-Projection</span>
              </div>
              <span className="font-mono text-[12px] font-bold text-slate">
                Acquisition: 28 Nov 2026 · 04:32 UTC
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <h1 className="font-display text-[32px] font-extrabold uppercase leading-[1.1] tracking-tight text-stark sm:text-[44px]">
                  Who <span className="text-skyblue">Discharged</span>?
                </h1>
                <p className="mt-3 font-sans text-[15px] leading-[1.6] text-slate">
                  By matching Sentinel-1 Synthetic Aperture Radar (SAR) slick morphology against AIS trajectory interpolation,
                  AquaTrace calculates the precise discharge origin point and ranks vessels that transited the corridor.
                </p>
                
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] font-bold text-darknavy">
                  <span className="border border-stark bg-cream px-2.5 py-1">📍 Sector: Red Sea (14.3° N, 42.1° E)</span>
                  <span className="border border-stark bg-cream px-2.5 py-1">🛰️ Sentinel-1A C-band SAR</span>
                  <span className="border border-stark bg-cream px-2.5 py-1">🌊 Estimated Release: ~42,000 Liters</span>
                </div>
              </div>

              {/* Primary Suspect Card Spotlight */}
              <div className="border-2 border-stark bg-cream p-5 shadow-brut">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <MonoLabel>Primary Suspect Identified</MonoLabel>
                  <span className="border-2 border-stark bg-crimson px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    94% Match Probability
                  </span>
                </div>
                <div className="mt-2 font-display text-[24px] sm:text-[26px] font-extrabold tracking-tight text-stark">
                  {topSuspect.name}
                </div>
                <div className="font-mono text-[12px] text-slate/90">
                  {topSuspect.flag} · IMO {topSuspect.imo} · MMSI {topSuspect.mmsi}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t-2 border-stark pt-3 font-mono text-[11px]">
                  <div>
                    <span className="text-slate/70 block text-[10px]">CPA TO ORIGIN</span>
                    <b className="text-crimson text-[13px]">{topSuspect.cpa}</b>
                  </div>
                  <div>
                    <span className="text-slate/70 block text-[10px]">TIME OF TRANSIT</span>
                    <b className="text-stark text-[13px]">{topSuspect.tcpa}</b>
                  </div>
                  <div>
                    <span className="text-slate/70 block text-[10px]">PLUME ALIGNMENT</span>
                    <b className="text-skyblue text-[13px]">{topSuspect.windAlignment}%</b>
                  </div>
                  <div>
                    <span className="text-slate/70 block text-[10px]">BALLAST STATE</span>
                    <b className="text-stark text-[11px]">{topSuspect.ballastStatus}</b>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedVessel(topSuspect)}
                  className="btn-brut mt-4 flex w-full items-center justify-center gap-2 bg-darknavy py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-skyblue"
                >
                  <FileText size={15} /> View Full Legal Evidence Dossier
                </button>
              </div>
            </div>
          </section>

          {/* Interactive Navigation Tabs */}
          <div className="flex flex-col sm:flex-row border-2 border-stark bg-white shadow-brut">
            <button
              type="button"
              onClick={() => setActiveTab('matrix')}
              className={`flex-1 py-3.5 px-4 font-mono text-[12px] font-bold uppercase tracking-[0.06em] transition-colors border-b-2 sm:border-b-0 sm:border-r-2 border-stark flex items-center justify-center gap-2 ${
                activeTab === 'matrix' ? 'bg-skyblue text-stark' : 'bg-white text-slate hover:bg-cream'
              }`}
            >
              <Ship size={16} /> 1. Suspect Trajectory Matrix
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('physics')}
              className={`flex-1 py-3.5 px-4 font-mono text-[12px] font-bold uppercase tracking-[0.06em] transition-colors border-b-2 sm:border-b-0 sm:border-r-2 border-stark flex items-center justify-center gap-2 ${
                activeTab === 'physics' ? 'bg-skyblue text-stark' : 'bg-white text-slate hover:bg-cream'
              }`}
            >
              <Waves size={16} /> 2. Plume Drift &amp; Hydrodynamic Model
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('legal')}
              className={`flex-1 py-3.5 px-4 font-mono text-[12px] font-bold uppercase tracking-[0.06em] transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'legal' ? 'bg-skyblue text-stark' : 'bg-white text-slate hover:bg-cream'
              }`}
            >
              <Scale size={16} /> 3. MARPOL Compliance &amp; Enforcement
            </button>
          </div>

          {/* TAB 1: Correlated Vessel Matrix */}
          {activeTab === 'matrix' && (
            <section className="card-3d bg-white p-4 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b-2 border-stark pb-4">
                <div>
                  <h2 className="font-display text-[20px] sm:text-[22px] font-bold uppercase tracking-tight text-stark">
                    Correlated Vessel Attribution Rankings
                  </h2>
                  <p className="mt-1 font-mono text-[12px] text-slate">
                    All vessels transiting within 15 NM of the discharge polygon during the 2-hour back-projection window.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
                  <div className="flex items-center gap-2 border-2 border-stark bg-cream px-3 py-2 focus-within:bg-white shadow-[2px_2px_0_#111111] w-full sm:w-64">
                    <Search size={14} className="shrink-0 text-stark" />
                    <input
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder="Search Vessel, IMO, Flag..."
                      className="bg-transparent font-mono text-[12px] text-stark outline-none placeholder:text-slate/60 w-full"
                    />
                    {q && (
                      <button type="button" onClick={() => setQ('')} className="text-stark/60 hover:text-stark">
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-4 sm:flex border-2 border-stark bg-white font-mono text-[11px] font-bold shadow-[2px_2px_0_#111111]">
                    {(['all', 'high', 'med', 'low'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setFilterLevel(lvl)}
                        className={`px-3 py-2 uppercase transition-colors ${
                          filterLevel === lvl ? 'bg-darknavy text-skyblue' : 'text-slate hover:bg-cream'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Interactive Cards (< md) */}
              <div className="mt-5 space-y-3 md:hidden">
                {filteredRows.map((v) => {
                  const isTop = v.rank === '#01'
                  return (
                    <div
                      key={v.imo}
                      onClick={() => setSelectedVessel(v)}
                      className={`border-2 border-stark p-4 shadow-brut active:translate-y-0.5 transition-transform cursor-pointer ${
                        isTop ? 'bg-crimson/5' : 'bg-cream'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[12px] font-bold text-stark">{v.rank}</span>
                            <b className="font-display text-[16px] text-darknavy">{v.name}</b>
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-slate">
                            {v.flag} · IMO {v.imo}
                          </div>
                        </div>
                        <Badge level={v.level}>{v.confidence}% {levelWord[v.level]}</Badge>
                      </div>

                      <div className="mt-2 h-2 w-full border border-stark bg-white">
                        <div
                          className={`h-full ${
                            v.level === 'high' ? 'bg-crimson' : v.level === 'med' ? 'bg-amber' : 'bg-stark'
                          }`}
                          style={{ width: `${v.confidence}%` }}
                        />
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-stark/20 pt-2.5 font-mono text-[11px]">
                        <div>
                          <span className="text-slate/70 block text-[9px]">SHIP TYPE</span>
                          <span className="text-stark font-bold">{v.type}</span>
                        </div>
                        <div>
                          <span className="text-slate/70 block text-[9px]">PROXIMITY (CPA)</span>
                          <span className="text-darknavy font-bold">{v.cpa} @ {v.tcpa}</span>
                        </div>
                        <div>
                          <span className="text-slate/70 block text-[9px]">DRIFT ALIGNMENT</span>
                          <span className="text-skyblue font-bold">{v.windAlignment}%</span>
                        </div>
                        <div>
                          <span className="text-slate/70 block text-[9px]">BALLAST</span>
                          <span className="text-stark">{v.ballastStatus}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedVessel(v)
                        }}
                        className={`btn-brut mt-3 flex w-full items-center justify-center gap-2 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-stark ${
                          isTop ? 'bg-skyblue' : 'bg-white'
                        }`}
                      >
                        <FileText size={14} /> Inspect Legal Dossier
                      </button>
                    </div>
                  )
                })}
                {filteredRows.length === 0 && (
                  <div className="border-2 border-stark bg-cream p-6 text-center font-mono text-[12px] text-slate">
                    No correlated vessels match “{q}”
                  </div>
                )}
              </div>

              {/* Desktop Matrix Table (>= md) */}
              <div className="mt-6 hidden overflow-x-auto md:block">
                <table className="w-full min-w-[960px] border-collapse font-mono text-[12px] text-slate">
                  <thead>
                    <tr className="bg-darknavy text-cream">
                      {cols.map((c) => (
                        <th
                          key={c}
                          className="border-2 border-stark px-3 py-3 text-left text-[11px] font-bold uppercase tracking-[0.06em]"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((v) => {
                      const isTop = v.rank === '#01'
                      return (
                        <tr
                          key={v.imo}
                          className={`border-2 border-stark transition-colors ${
                            isTop ? 'bg-crimson/5 hover:bg-crimson/10 font-medium' : 'hover:bg-cream'
                          }`}
                        >
                          <td className="px-3 py-3.5 font-bold text-stark">{v.rank}</td>
                          <td className="px-3 py-3.5 whitespace-nowrap">
                            <b className="font-display text-[14px] text-darknavy block leading-tight">
                              {v.name}
                            </b>
                            <span className="text-[11px] text-slate/80">{v.flag}</span>
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap tabular-nums">
                            {v.imo} / {v.mmsi}
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap">
                            <span className="text-stark block">{v.type}</span>
                            <span className="text-[10px] text-slate/80">{v.ballastStatus}</span>
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap font-bold text-darknavy tabular-nums">
                            {v.cpa}
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap tabular-nums text-stark">
                            {v.tcpa}
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap tabular-nums font-bold text-skyblue">
                            {v.windAlignment}%
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <Badge level={v.level}>{v.confidence}% {levelWord[v.level]}</Badge>
                              <div className="w-16 h-2 border border-stark bg-cream hidden sm:block">
                                <div
                                  className={`h-full ${
                                    v.level === 'high' ? 'bg-crimson' : v.level === 'med' ? 'bg-amber' : 'bg-stark'
                                  }`}
                                  style={{ width: `${v.confidence}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedVessel(v)}
                              className={`btn-brut px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-stark flex items-center gap-1.5 ${
                                isTop ? 'bg-skyblue' : 'bg-cream hover:bg-white'
                              }`}
                            >
                              <FileText size={12} /> Dossier
                            </button>
                          </td>
                        </tr>
                      )
                    })}

                    {filteredRows.length === 0 && (
                      <tr>
                        <td colSpan={cols.length} className="px-4 py-8 text-center font-mono text-slate">
                          No correlated vessels match “{q}”
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 2: Hydrodynamic Plume Modeling */}
          {activeTab === 'physics' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="card-3d bg-white p-6 lg:col-span-2">
                  <div className="flex items-center justify-between border-b-2 border-stark pb-3">
                    <h3 className="font-display text-[20px] font-bold uppercase text-stark">
                      Plume Drift Back-Projection Timeline
                    </h3>
                    <span className="border border-stark bg-darknavy px-2 py-0.5 font-mono text-[10px] font-bold text-skyblue">
                      Eulerian Drift Model
                    </span>
                  </div>

                  <div className="mt-5 space-y-4 font-mono text-[12px]">
                    <div className="border-l-4 border-l-crimson bg-cream p-3 shadow-sm">
                      <div className="flex justify-between items-center text-stark font-bold">
                        <span>03:45 UTC — DISCHARGE ORIGIN TIMESTAMPE</span>
                        <span className="text-crimson">T - 47 MIN</span>
                      </div>
                      <p className="mt-1 font-sans text-slate text-[13px]">
                        Hydrodynamic back-projection of wind and surface currents indicates the tail of the slick plume was released at <b>14.32° N, 42.14° E</b>. 
                        <b> MV SEAMARINER</b> was transiting directly over this coordinate with heading 145°.
                      </p>
                    </div>

                    <div className="border-l-4 border-l-amber bg-cream p-3 shadow-sm">
                      <div className="flex justify-between items-center text-stark font-bold">
                        <span>04:10 UTC — SECONDARY PASSAGE</span>
                        <span className="text-amber">T - 22 MIN</span>
                      </div>
                      <p className="mt-1 font-sans text-slate text-[13px]">
                        <b>MT ORION PACIFIC</b> transited 3.8 Nautical Miles north of the active slick. Trajectory heading (160°) diverged from slick major axis by 54°.
                      </p>
                    </div>

                    <div className="border-l-4 border-l-[#059669] bg-cream p-3 shadow-sm">
                      <div className="flex justify-between items-center text-stark font-bold">
                        <span>04:32 UTC — SENTINEL-1A SAR ACQUISITION</span>
                        <span className="text-[#059669]">ACQUISITION PASS</span>
                      </div>
                      <p className="mt-1 font-sans text-slate text-[13px]">
                        Satellite radar sweeps the southern Red Sea corridor. Backscatter dampening of -8.2 dB confirms fresh mineral oil surface film covering 14.5 sq. km.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="card-3d bg-white p-6 space-y-4">
                  <div className="border-b-2 border-stark pb-2 font-display text-[18px] font-bold uppercase text-stark">
                    Metocean Variables
                  </div>
                  <div className="space-y-3 font-mono text-[12px]">
                    <div className="border border-stark p-3 bg-cream">
                      <span className="text-slate/70 block text-[10px] uppercase font-bold">Surface Current Vector</span>
                      <b className="text-stark text-[14px]">1.8 kts @ 142° SE</b>
                      <p className="mt-1 text-[11px] text-slate">Red Sea basin southward outflow</p>
                    </div>
                    <div className="border border-stark p-3 bg-cream">
                      <span className="text-slate/70 block text-[10px] uppercase font-bold">Wind Drift Forcing</span>
                      <b className="text-stark text-[14px]">14 kts @ 320° NW</b>
                      <p className="mt-1 text-[11px] text-slate">Leeway coefficient: 3.2%</p>
                    </div>
                    <div className="border border-stark p-3 bg-cream">
                      <span className="text-slate/70 block text-[10px] uppercase font-bold">Significant Wave Height</span>
                      <b className="text-stark text-[14px]">1.2 meters (Sea State 3)</b>
                      <p className="mt-1 text-[11px] text-slate">Optimal SAR slick detection window</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* TAB 3: MARPOL Regulatory Compliance & Legal Case */}
          {activeTab === 'legal' && (
            <section className="card-3d bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-stark pb-4">
                <div>
                  <h3 className="font-display text-[22px] font-bold uppercase text-stark">
                    MARPOL 73/78 Annex I Compliance Audit
                  </h3>
                  <p className="mt-1 font-mono text-[12px] text-slate">
                    International Maritime Organization (IMO) Environmental Enforcement Dossier
                  </p>
                </div>
                <span className="border-2 border-stark bg-crimson px-3 py-1 font-mono text-[11px] font-bold uppercase text-white shadow-brut">
                  Actionable Evidence Packet
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="border-2 border-stark bg-cream p-4 shadow-brut">
                  <div className="flex items-center gap-2 font-display text-[16px] font-bold text-darknavy">
                    <ShieldAlert size={18} className="text-crimson" /> Regulation 15 Breach
                  </div>
                  <p className="mt-2 font-sans text-[13px] text-slate leading-[1.6]">
                    Discharge of oil or oily mixtures into the sea from any oil tanker within 50 nautical miles from land is strictly prohibited. Observed slick volume (~42 m³) exceeds permissible effluent limits.
                  </p>
                </div>

                <div className="border-2 border-stark bg-cream p-4 shadow-brut">
                  <div className="flex items-center gap-2 font-display text-[16px] font-bold text-darknavy">
                    <Scale size={18} className="text-skyblue" /> Coastal State Jurisdiction
                  </div>
                  <p className="mt-2 font-sans text-[13px] text-slate leading-[1.6]">
                    Incident occurred in the southern Red Sea transit corridor within littoral Exclusive Economic Zones (EEZ). Evidence dossier formatted for submission to regional port state control inspectors.
                  </p>
                </div>

                <div className="border-2 border-stark bg-cream p-4 shadow-brut">
                  <div className="flex items-center gap-2 font-display text-[16px] font-bold text-darknavy">
                    <FileCheck size={18} className="text-[#059669]" /> Flag State Notification
                  </div>
                  <p className="mt-2 font-sans text-[13px] text-slate leading-[1.6]">
                    Primary target <b>MV SEAMARINER</b> flies the flag of Liberia (IMO 9876543). Certified SAR attribution logs and AIS telemetry ready for transmission to the Liberian Maritime Authority.
                  </p>
                </div>
              </div>

              <div className="border-2 border-stark bg-darknavy p-5 text-cream flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display text-[18px] font-bold text-white">
                    Official Evidentiary Audit Package #1734A
                  </div>
                  <p className="mt-1 font-mono text-[12px] text-cream/70">
                    Includes Sentinel-1A calibrated Geotiff radar scenes, spatio-temporal back-projection charts, and AIS forensic logbook.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVessel(topSuspect)}
                  className="btn-brut flex items-center gap-2 bg-skyblue px-4 py-2 font-mono text-[12px] font-bold uppercase text-stark"
                >
                  <Download size={15} /> Download Signed Legal Packet
                </button>
              </div>
            </section>
          )}

        </Container>
      </main>

      <Footer />

      {/* Legal Dossier Modal */}
      {selectedVessel && (
        <DossierModal vessel={selectedVessel} onClose={() => setSelectedVessel(null)} />
      )}
    </div>
  )
}
