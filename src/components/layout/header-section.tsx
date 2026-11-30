"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"

const eventDate = "19 de março de 2027"
const calendarUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=XV%20Anos%20da%20Let%C3%ADcia&dates=20270319T230000Z/20270320T020000Z&details=Uma%20noite%20especial%20para%20celebrar%20os%20XV%20anos%20da%20Let%C3%ADcia.&location=Sal%C3%A3o%20de%20Festas%20Tropical%2C%20Av.%20Monsenhor%20F%C3%A9lix%2C%20255%2C%20Iraj%C3%A1%2C%20Rio%20de%20Janeiro"

export default function HeaderSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#1c1015] px-5 py-12 text-[#F6EAD1] sm:px-8 lg:px-12">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_35%,rgba(139,13,30,.38),transparent_48%),linear-gradient(135deg,#160e12_0%,#32131d_55%,#160e12_100%)]" />
      <div className="absolute inset-5 -z-10 rounded-[2rem] border border-[#D4AF37]/25 sm:inset-8" />
      <div className="pointer-events-none absolute -right-28 top-10 -z-10 h-80 w-80 rounded-full border border-[#D4AF37]/15" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full border border-[#D4AF37]/10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.35em] text-[#D4AF37] sm:text-sm">
            Uma noite de conto de fadas
          </p>
          <h1 className="font-title text-5xl leading-tight text-[#F6EAD1] sm:text-6xl lg:text-7xl">
            Save the Date
          </h1>
          <div className="mx-auto my-6 h-px w-24 bg-[#D4AF37] lg:mx-0" />
          <p className="font-title text-4xl text-[#D4AF37] sm:text-5xl">XV Anos</p>
          <p className="mt-1 font-logo text-6xl text-[#F6EAD1] sm:text-7xl">Letícia</p>
          <p className="mt-7 text-lg text-[#F6EAD1]/80">
            Uma celebração especial merece ser compartilhada com pessoas especiais.
          </p>

          <div className="mt-8 space-y-2">
            <p className="font-title text-4xl text-[#D4AF37] sm:text-5xl">19.03.2027</p>
            <p className="text-sm uppercase tracking-[.25em] text-[#F6EAD1]/80">Sexta-feira · às 20h</p>
          </div>

          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[.18em] text-[#F6EAD1] transition-colors hover:bg-[#D4AF37] hover:text-[#241319] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            Adicionar ao calendário
          </a>
          <p className="mt-5 text-xs tracking-wide text-[#F6EAD1]/55">
            Em breve, o convite oficial com todos os detalhes.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: .98, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: reduceMotion ? 0 : .15, ease: "easeOut" }}
          className="order-1 mx-auto w-full max-w-[430px] lg:order-2"
        >
          <div className="relative rounded-t-[48%] rounded-b-[2rem] border border-[#D4AF37]/55 bg-[#D4AF37]/10 p-2 shadow-[0_25px_90px_rgba(0,0,0,.45)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[46%] rounded-b-[1.5rem]">
              <Image
                src="/Foto%20da%20debutante.png"
                alt="Letícia em seu ensaio de debutante"
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 430px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1015]/45 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-[#D4AF37]/70 bg-[#241319] px-6 py-2 text-center text-xs uppercase tracking-[.24em] text-[#D4AF37]">
              Uma noite inesquecível
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-[10px] uppercase tracking-[.35em] text-[#D4AF37]/60 md:block">
        Com carinho, esperamos por você
      </div>
    </section>
  )
}
