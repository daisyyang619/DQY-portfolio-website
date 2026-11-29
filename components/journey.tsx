"use client"
import { sitePath } from "../data/site-path"

import { ArrowDownToLine, MapPin } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { useEffect, useId, useRef, useState } from "react"
import { experiences } from "../data/experience"
import { education } from "../data/education"
import { footprintExperiences, locations } from "../data/locations"

const views = ["Career Journey", "Education", "Global Footprint"]

export function Journey({ cvUrl }: { cvUrl?: string }) {
  const [tab, setTab] = useState(0)
  const id = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const reduced = useReducedMotion()
  return <section id="work" className="editorial journey">
    <div className="shell section">
      <header className="journey-header">
        <h2>My journey so far.</h2>
        <p>Across disciplines, institutions and borders — connecting international development, finance and climate action.</p>
      </header>
      <div className="journey-tabs" role="tablist" aria-label="Journey views">
        {views.map((view, index) => <button type="button" role="tab" ref={node => { tabs.current[index] = node }} key={view} id={id + "-tab-" + index} aria-selected={tab === index} aria-controls={id + "-panel-" + index} tabIndex={tab === index ? 0 : -1} onClick={() => setTab(index)} onKeyDown={event => {
          const next = { ArrowLeft: (index + 2) % 3, ArrowRight: (index + 1) % 3, Home: 0, End: 2 }[event.key]
          if (next === undefined) return
          event.preventDefault()
          setTab(next)
          tabs.current[next]?.focus()
        }}>{tab === index && <motion.span className="tab-selection" layoutId={reduced ? undefined : id} transition={{ duration: .22 }} />}<span>{view}</span></button>)}
      </div>
      {views.map((view, index) => <div key={view} role="tabpanel" tabIndex={0} id={id + "-panel-" + index} aria-labelledby={id + "-tab-" + index} hidden={tab !== index}>
        {tab === index && (index === 0 ? <Career cvUrl={cvUrl} /> : index === 1 ? <Education /> : <Footprint />)}
      </div>)}
    </div>
  </section>
}

function Career({ cvUrl }: { cvUrl?: string }) {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      const cards = Array.from(list.current?.children ?? [])
      const guide = window.innerHeight * .46
      const current = cards.findIndex(card => card.getBoundingClientRect().bottom >= guide)
      setActive(current === -1 ? Math.max(0, cards.length - 1) : current)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    if (list.current) observer.observe(list.current)
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])
  return <div className="journey-career">
    <aside className="journey-sticky">
      <p className="journal-mono">CAREER JOURNEY</p>
      <h3>{experiences[active].chapter}</h3>
      <p>{experiences[active].organisation}</p>
      <div className="chapter-progress"><progress value={active + 1} max={experiences.length} aria-label="Career chapter progress" /><span className="journal-mono">{String(active + 1).padStart(2, "0")} / {String(experiences.length).padStart(2, "0")}</span></div>
      {cvUrl ? <a className="button journal-button" download href={cvUrl}><ArrowDownToLine size={17} /> Download CV</a> : <button className="button journal-button" disabled type="button"><ArrowDownToLine size={17} /> Download CV</button>}
    </aside>
    <ol className="journey-entries" ref={list}>
      {experiences.map((item, index) => <li className={index === active ? "active" : ""} key={item.id} aria-current={index === active ? "step" : undefined}>
        <article className="journal-card">
          <header className="career-identity">
            <div><p className="journal-mono">{item.dates}</p><h3 className="institution-label">{item.organisation}</h3></div>
          </header>
          <p className="career-location"><MapPin size={15} />{item.locations.join(" · ")}</p>
          <p className="career-chapter">{item.chapter}</p>
          {item.role && <p className="career-role">{item.role}</p>}
          <p>{item.summary}</p>
          {item.positions && <ol className="positions">{item.positions.map(position => <li key={position.title}><strong>{position.title}</strong>{position.dates && <span className="journal-mono">{position.dates}</span>}</li>)}</ol>}
          <ul className="journal-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </article>
      </li>)}
    </ol>
  </div>
}

function Education() {
  return <div className="journey-education">
    <h3>Built across disciplines.</h3>
    <p>Three degrees. Four universities. An interdisciplinary perspective on global challenges.</p>
    <div className="education-grid">{education.map(item => <article className={"journal-card " + (item.degree ? "degree-card" : "study-card")} key={item.id}>
      <p className="journal-mono">{item.degree || "International study"}</p>
      <h4 className="institution-label">{item.university}</h4>
      <p className="career-role">{item.programme}</p>
      <p>{item.location}{item.dates && " · " + item.dates}</p>
      {item.distinctions && <ul className="journal-tags">{item.distinctions.map(label => <li key={label}>{label}</li>)}</ul>}
      {item.image && <img src={sitePath(item.image)} alt={item.university} loading="lazy" />}
      {item.url && <a className="journal-link" href={item.url}>Supporting materials</a>}
    </article>)}</div>
  </div>
}

const points = locations.map(city => ({
  ...city, x: 420 + (city.coordinates[0] - 22) * 2.65, y: 35 + (78 - city.coordinates[1]) * 2.25,
}))
const connections = [[0, 4], [4, 1], [1, 2], [2, 3], [3, 5], [4, 3]]

function Footprint() {
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const id = useId()
  const city = points[hovered ?? selected]
  return <div className="journey-map">
    <div className="map-panel">
      <svg viewBox="300 36 480 228" aria-label="Map of Europe and Asia showing six academic and professional locations" role="group">
        <defs><pattern id={id + "-grid"} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#315346" strokeWidth="1" /></pattern></defs>
        <rect width="940" height="360" fill={"url(#" + id + "-grid)"} />
        <image href={sitePath("/images/journey-land.svg")} width="940" height="360" aria-hidden="true" />
        {connections.map(([start, end]) => {
          const a = points[start], b = points[end]
          return <path key={start + "-" + end} className={"map-connection " + ([start, end].includes(hovered ?? selected) ? "lit" : "")} d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 30} ${b.x} ${b.y}`} />
        })}
        {points.map((point, index) => <g key={point.id} className={"map-point " + (city.id === point.id ? "selected" : "")} role="button" tabIndex={0} aria-label={point.label} aria-pressed={selected === index} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onClick={() => setSelected(index)} onKeyDown={event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            setSelected(index)
          }
        }}>
          <circle cx={point.x} cy={point.y} r="13" className="map-hit" />
          <circle cx={point.x} cy={point.y} r="5" className="map-dot" />
          <text x={point.x + point.offset[0]} y={point.y + point.offset[1]}>{point.city}</text>
        </g>)}
      </svg>
      <p>Connections between academic and professional locations.</p>
    </div>
    <div className="map-sidebar">
      <div className="city-select" aria-label="Choose a city" role="group">{points.map((point, index) => <button type="button" key={point.id} aria-pressed={index === selected} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onClick={() => setSelected(index)}>{point.city}</button>)}</div>
      <div className="journal-card city-details" aria-live={hovered === null ? "polite" : "off"}>
        <h3>{city.label}</h3>
        <ul>
          {city.roles.map(role => {
            const item = experiences.find(entry => entry.id === role)!
            const position = city.id === "astana" ? item.positions?.[0]?.title : item.role ?? item.positions?.[0]?.title
            return <li key={role}><div><strong className="institution-label">{item.organisation}</strong>{position && <p>{position}</p>}</div></li>
          })}
          {footprintExperiences[city.id]?.map(item => <li key={item.organisation}>
            <div><strong className="institution-label">{item.organisation}</strong><p>{item.department}</p></div>
          </li>)}
          {city.studies.map(study => {
            const item = education.find(entry => entry.id === study)!
            return <li key={study}><div><strong className="institution-label">{item.university}</strong><p>{item.degree && item.degree + " · "}{item.programme}</p></div></li>
          })}
        </ul>
      </div>
    </div>
  </div>
}
