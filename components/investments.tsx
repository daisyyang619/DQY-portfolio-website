"use client"

import { useState } from "react"
import { type ImpactEntry, investments, visibleImpact } from "../data/impact"
import { ImpactCard } from "./impact-card"

const regions = ["All", "Asia", "Europe", "Africa"] as const

export function Investments() {
  const [region, setRegion] = useState<typeof regions[number]>("All")
  const [sector, setSector] = useState("")
  const [expanded, setExpanded] = useState(false)
  const entries = visibleImpact(investments)
  const sectors = [...new Set(entries.map(entry => entry.sector))].sort()
  const filtering = region !== "All" || sector !== ""
  const matches = entries.filter(entry => (region === "All" || entry.region === region) && (!sector || entry.sector === sector))
  const visible: ImpactEntry[] = expanded || filtering ? matches : entries.filter(entry => entry.featured).slice(0, 3)
  return <>
    <div className="impact-filters">
      <div className="city-select" role="group" aria-label="Filter projects by region">
        {regions.map(item => <button key={item} aria-pressed={region === item} type="button" onClick={() => setRegion(item)}>{item}</button>)}
      </div>
      <label>Sector <select value={sector} onChange={event => setSector(event.target.value)}><option value="">All sectors</option>{sectors.map(item => <option key={item}>{item}</option>)}</select></label>
    </div>
    <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
    <div className="impact-grid" id="investment-gallery">{visible.map(entry => <ImpactCard entry={entry} key={entry.title} />)}</div>
    {!visible.length && <p>No projects match these filters.</p>}
    {!filtering && entries.length > entries.filter(entry => entry.featured).slice(0, 3).length && <button className="button journal-button gallery-toggle" type="button" aria-expanded={expanded} aria-controls="investment-gallery" onClick={() => setExpanded(!expanded)}>{expanded ? "Show featured projects" : "View all projects"}</button>}
  </>
}
