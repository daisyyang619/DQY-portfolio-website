"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { useEffect, useState } from "react"

const greetings = [["Hello", "en"], ["你好", "zh"], ["Bonjour", "fr"], ["Hallo", "de"], ["Ciao", "it"], ["Привет", "ru"], ["Hola", "es"], ["مرحبا", "ar"]]
export function Greeting() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = window.setInterval(() => setIndex(value => (value + 1) % greetings.length), 2500)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion])
  const [label, language] = greetings[index]
  return <div className="greeting">
    <span className="sr-only">Hello</span>
    <span className="greeting-roll" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.span key={language} lang={language} dir={language === "ar" ? "rtl" : "ltr"} initial={{ y: "85%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-85%", opacity: 0 }} transition={{ duration: 0.32 }}>{label}</motion.span>
      </AnimatePresence>
    </span>
    <span className="greeting-hand">{reducedMotion ? <span aria-hidden="true">👋</span> : <button type="button" className="animation-toggle" title={paused ? "Resume greeting animation" : "Pause greeting animation"} aria-label={paused ? "Resume greeting animation" : "Pause greeting animation"} onClick={() => setPaused(value => !value)}><span aria-hidden="true">👋</span></button>}</span>
  </div>
}
