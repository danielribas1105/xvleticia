"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

const targetDate = new Date("2027-03-19T20:00:00-03:00").getTime()

function getRemaining() {
  const distance = Math.max(0, targetDate - Date.now())
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000),
  }
}

export default function CountdownSection() {
  const [remaining, setRemaining] = useState(getRemaining)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const units = [
    ["Dias", remaining.days],
    ["Horas", remaining.hours],
    ["Minutos", remaining.minutes],
    ["Segundos", remaining.seconds],
  ] as const

  return (
    <section className="bg-[#F6EAD1] px-5 py-20 text-center sm:px-8">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: .4 }}
        transition={{ duration: .7 }}
        className="mx-auto max-w-4xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[.3em] text-[#8B0D1E]">A contagem já começou</p>
        <h2 className="mt-3 font-title text-4xl text-[#5A2730] sm:text-5xl">Até a nossa noite especial</h2>
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-4 gap-2 sm:gap-5">
          {units.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-[#D4AF37]/45 bg-white/55 px-2 py-5 shadow-sm sm:px-4 sm:py-7">
              <p className="font-title text-3xl tabular-nums text-[#8B0D1E] sm:text-5xl">
                {String(value).padStart(2, "0")}
              </p>
              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#76534A] sm:text-xs">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
