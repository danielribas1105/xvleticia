"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"

const calendarUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=XV%20Anos%20da%20Let%C3%ADcia&dates=20270319T230000Z/20270320T020000Z&details=Uma%20noite%20especial%20para%20celebrar%20os%20XV%20anos%20da%20Let%C3%ADcia.&location=Sal%C3%A3o%20de%20Festas%20Tropical%2C%20Av.%20Monsenhor%20F%C3%A9lix%2C%20255%2C%20Iraj%C3%A1%2C%20Rio%20de%20Janeiro"

export default function HeaderSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#1c1015] px-5 py-16 text-[#F6EAD1] sm:px-8 lg:px-12">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_35%,rgba(139,13,30,.42),transparent_48%),linear-gradient(135deg,#160e12_0%,#32131d_55%,#160e12_100%)]" />
      <div className="absolute inset-4 -z-10 rounded-[2rem] border border-[#D4AF37]/25 sm:inset-8" />
      <div className="pointer-events-none absolute -right-28 top-10 -z-10 h-80 w-80 rounded-full border border-[#D4AF37]/15" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full border border-[#D4AF37]/10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/[.07] px-4 py-2 text-[10px] font-semibold uppercase tracking-[.24em] text-[#E8C879] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            Uma noite de conto de fadas
          </div>
          <h1 className="font-title text-5xl leading-[1.05] text-[#F6EAD1] sm:text-6xl lg:text-7xl">
            Save the <span className="text-[#D4AF37]">Date</span>
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#F6EAD1]/70 sm:text-base">
            Uma noite especial merece ser compartilhada com pessoas especiais.
          </p>

          <div className="my-8 flex items-center justify-center gap-4 lg:justify-start">
            <span className="h-px w-12 bg-[#D4AF37]/70" />
            <span className="font-title text-3xl text-[#D4AF37] sm:text-4xl">XV anos</span>
            <span className="h-px w-12 bg-[#D4AF37]/70" />
          </div>
          <p className="font-logo text-6xl text-[#F6EAD1] sm:text-7xl">Letícia</p>

          <div className="mt-8">
            <p className="font-title text-4xl tracking-wide text-[#D4AF37] sm:text-5xl">19.03.2027</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[.25em] text-[#F6EAD1]/75 sm:text-sm">
              Sexta-feira <span className="mx-2 text-[#D4AF37]">•</span> às 20h
            </p>
          </div>

          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-bold uppercase tracking-[.15em] text-[#241319] shadow-[0_8px_30px_rgba(212,175,55,.2)] transition-all hover:-translate-y-0.5 hover:bg-[#E8C879] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            Salvar a data <span aria-hidden="true">↗</span>
          </a>
          <p className="mt-5 text-xs tracking-wide text-[#F6EAD1]/50">
            Em breve, o convite oficial com todos os detalhes.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: .96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: reduceMotion ? 0 : .12, ease: "easeOut" }}
          className="order-1 mx-auto w-full max-w-[500px] lg:order-2"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-t-[48%] rounded-b-[2rem] border border-[#D4AF37]/55 bg-[#D4AF37]/[.06] p-2 shadow-[0_25px_90px_rgba(0,0,0,.4)]">
            <div className="relative h-full w-full overflow-hidden rounded-t-[46%] rounded-b-[1.5rem]">
              <Image
                src="/images/enchanted-castle.svg"
                alt="Ilustração de um castelo encantado sob a luz da lua"
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 440px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-5 right-5 w-24 drop-shadow-[0_8px_18px_rgba(0,0,0,.5)] sm:bottom-7 sm:right-7 sm:w-32">
              <Image src="/images/enchanted-rose.svg" alt="Rosa vermelha emoldurada por ornamentos dourados" width={420} height={520} />
            </div>
            <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full border border-[#D4AF37]/55 bg-[#241319]/80 px-5 py-2 text-[9px] font-semibold uppercase tracking-[.3em] text-[#E8C879] backdrop-blur-sm sm:top-7 sm:text-[10px]">
              Era uma vez...
            </div>
          </div>
          <p className="mt-6 text-center font-title text-xl italic tracking-wide text-[#E8C879]/90">
            Uma celebração para guardar na memória
          </p>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-[10px] uppercase tracking-[.35em] text-[#D4AF37]/55 md:block">
        Com carinho, esperamos por você
      </div>
    </section>
  )
}
