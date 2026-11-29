"use client"
import { sitePath } from "../data/site-path"

import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const links = [["about", "About"], ["work", "Work"], ["insights", "Insights"], ["lab", "Digital Lab"], ["beyond-work", "Beyond Work"], ["contact", "Contact"]]

export function Navigation() {
  const home = usePathname() === "/"
  const [active, setActive] = useState("about")
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!home) return
    const update = () => {
      const current = [...links].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 160)
      setActive(current?.[0] ?? "about")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [home])
  return <header className="site-header" onKeyDown={event => { if (event.key === "Escape" && open) { setOpen(false); document.getElementById("menu-toggle")?.focus() } }}>
    <div className="shell nav-inner">
      <a className="wordmark" href={sitePath("/")} aria-label="Daisy Qing Yang home">DQY<span>.</span></a>
      <button id="menu-toggle" className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
      <nav id="site-nav" className={open ? "open" : ""} aria-label="Main navigation">{links.map(([id, label]) =>
        <a href={id === "insights" && !home ? sitePath("/insights/") : home ? "#" + id : sitePath("/#" + id)} key={id} onClick={() => setOpen(false)} aria-current={(home ? active === id : id === "insights") ? "location" : undefined}>{label}</a>
      )}</nav>
    </div>
  </header>
}
