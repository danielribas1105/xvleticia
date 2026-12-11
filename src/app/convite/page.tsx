"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  CalendarDays,
  CheckCircle2,
  Gift,
  MapPin,
  Music2,
  Rose,
  Sparkles,
} from "lucide-react"

const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=XV%20Anos%20da%20Leticia&dates=20270319T230000Z/20270320T020000Z&details=Celebracao%20dos%20XV%20anos%20da%20Leticia&location=Sal%C3%A3o%20de%20Festas%20Tropical%2C%20Av.%20Monsenhor%20F%C3%A9lix%2C%20255%2C%20Iraj%C3%A1%2C%20Rio%20de%20Janeiro"

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Sal%C3%A3o+de+Festas+Tropical%2C+Av.+Monsenhor+F%C3%A9lix%2C+255%2C+Iraj%C3%A1%2C+Rio+de+Janeiro"

const actions = [
  {
    title: "Adicionar ao calendário",
    description: "Guarde essa noite especial",
    href: calendarUrl,
    icon: CalendarDays,
    external: true,
  },
  {
    title: "Ver localização",
    description: "Encontre o caminho até a festa",
    href: mapUrl,
    icon: MapPin,
    external: true,
  },
]

export default function ConvitePage() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100d18] px-5 py-12 text-[#F6EAD1]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(91,39,56,.5),transparent_48%),linear-gradient(180deg,#151322_0%,#24121c_60%,#100d18_100%)]" />
      <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-[#D4AF37]/20 sm:inset-8" />
      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full border border-[#D4AF37]/10" />
      <div className="pointer-events-none absolute -right-28 bottom-20 h-96 w-96 rounded-full border border-[#D4AF37]/10" />

      <div className="relative mx-auto flex min-h-[calc(100svh-6rem)] w-full max-w-5xl flex-col items-center justify-center">
        <div className="mb-10 text-center">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.42em] text-[#D4AF37] sm:text-xs">
            Um convite especial
          </p>
          <h1 className="font-title text-4xl text-[#F6EAD1] sm:text-5xl">
            Era uma vez...
          </h1>
          <p className="mt-3 text-sm text-[#F6EAD1]/65">
            Uma noite mágica espera por você.
          </p>
        </div>

        <div className="relative flex h-[340px] w-full max-w-[min(88vw,540px)] items-center justify-center sm:h-[390px]">
          <AnimatePresence>
            {!isOpen && (
              <motion.button
                type="button"
                aria-label="Abrir o envelope do convite"
                onClick={() => setIsOpen(true)}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.5 }}
                className="group relative h-[230px] w-full max-w-[430px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D4AF37] sm:h-[270px]"
              >
                <div className="absolute inset-0 rounded-xl border border-[#E8C879]/70 bg-gradient-to-br from-[#8b542d] via-[#5a281f] to-[#2b151b] shadow-[0_25px_70px_rgba(0,0,0,.55)]" />
                <div className="absolute inset-3 rounded-lg border border-[#E8C879]/40" />
                <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-b from-[#a56c3b] to-[#51251f]" style={{ clipPath: "polygon(0 0,50% 72%,100% 0,100% 100%,0 100%)" }} />
                <motion.div
                  className="absolute inset-x-0 top-0 h-[68%] origin-top bg-gradient-to-b from-[#e5bd70] via-[#a76b3b] to-[#693326] shadow-lg"
                  style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }}
                  animate={{ rotateX: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.7 }}
                />
                <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F5D98E] bg-[#7e1024] shadow-[0_0_35px_rgba(212,175,55,.3)] transition-transform group-hover:scale-110">
                    <Rose className="h-8 w-8 text-[#F5D98E]" strokeWidth={1.4} />
                  </div>
                  <span className="mt-4 font-title text-2xl text-[#F8E4B0]">
                    Para você
                  </span>
                </div>
                <span className="absolute -bottom-12 left-0 right-0 text-center text-xs font-semibold uppercase tracking-[.22em] text-[#E8C879]">
                  Toque para abrir
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 90, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 60, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 90, damping: 18 }}
                className="absolute z-20 w-full max-w-[540px] rounded-t-[48%] rounded-b-2xl border border-[#D4AF37]/60 bg-gradient-to-b from-[#30202a] via-[#21151e] to-[#160f17] px-6 pb-8 pt-12 text-center shadow-[0_25px_90px_rgba(0,0,0,.65)] sm:px-12 sm:pt-16"
              >
                <div className="absolute inset-3 rounded-t-[48%] rounded-b-xl border border-[#D4AF37]/20" />
                <div className="relative">
                  <Sparkles className="mx-auto mb-3 h-5 w-5 text-[#D4AF37]" />
                  <p className="text-[10px] font-semibold uppercase tracking-[.35em] text-[#D4AF37]">
                    A Bela e a Fera
                  </p>
                  <h2 className="mt-3 font-title text-5xl text-[#F5D98E] sm:text-6xl">
                    Leticia
                  </h2>
                  <p className="mt-2 text-xs uppercase tracking-[.3em] text-[#F6EAD1]/80">
                    XV anos
                  </p>
                  <div className="mx-auto my-6 flex max-w-xs items-center gap-3 text-[#D4AF37]">
                    <span className="h-px flex-1 bg-[#D4AF37]/60" />
                    <Rose className="h-5 w-5" />
                    <span className="h-px flex-1 bg-[#D4AF37]/60" />
                  </div>
                  <p className="font-title text-2xl italic text-[#F6EAD1]">
                    Você é nosso convidado para celebrar uma noite encantada.
                  </p>
                  <p className="mt-6 font-title text-4xl text-[#E8C879]">
                    19 de março de 2027
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[.24em] text-[#F6EAD1]/75">
                    Sexta-feira · às 20 horas
                  </p>
                  <div className="my-6 rounded-xl border border-[#D4AF37]/25 bg-black/20 p-4">
                    <p className="font-semibold text-[#F5D98E]">
                      Salão de Festas Tropical
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#F6EAD1]/70">
                      Av. Monsenhor Félix, 255
                      <br />
                      Irajá · Rio de Janeiro
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {actions.map(({ title, description, href, icon: Icon }) => (
                      <a
                        key={title}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-16 items-center gap-3 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/[.07] p-3 text-left transition hover:-translate-y-0.5 hover:bg-[#D4AF37]/[.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                      >
                        <Icon className="h-5 w-5 shrink-0 text-[#E8C879]" />
                        <span>
                          <span className="block text-sm font-semibold text-[#F6EAD1]">{title}</span>
                          <span className="mt-0.5 block text-xs text-[#F6EAD1]/55">{description}</span>
                        </span>
                      </a>
                    ))}
                    <a
                      href="#presentes"
                      className="flex min-h-16 items-center gap-3 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/[.07] p-3 text-left transition hover:bg-[#D4AF37]/[.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <Gift className="h-5 w-5 shrink-0 text-[#E8C879]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#F6EAD1]">Lista de presentes</span>
                        <span className="mt-0.5 block text-xs text-[#F6EAD1]/55">Acesse as sugestões</span>
                      </span>
                    </a>
                    <a
                      href="#confirmacao"
                      className="flex min-h-16 items-center gap-3 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/[.07] p-3 text-left transition hover:bg-[#D4AF37]/[.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E8C879]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#F6EAD1]">Confirmar presença</span>
                        <span className="mt-0.5 block text-xs text-[#F6EAD1]/55">Reserve seu lugar</span>
                      </span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 mt-10 grid w-full max-w-[540px] gap-4 sm:grid-cols-2"
          >
            <div id="presentes" className="rounded-xl border border-[#D4AF37]/25 bg-white/[.04] p-4 text-center">
              <Gift className="mx-auto mb-2 h-5 w-5 text-[#D4AF37]" />
              <h3 className="font-title text-xl text-[#F5D98E]">Lista de presentes</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F6EAD1]/60">
                O link da lista será disponibilizado junto às informações finais.
              </p>
            </div>
            <div id="confirmacao" className="rounded-xl border border-[#D4AF37]/25 bg-white/[.04] p-4 text-center">
              <CheckCircle2 className="mx-auto mb-2 h-5 w-5 text-[#D4AF37]" />
              <h3 className="font-title text-xl text-[#F5D98E]">Confirmação de presença</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F6EAD1]/60">
                A confirmação será ativada quando definirmos o formulário de RSVP.
              </p>
            </div>
          </motion.div>
        )}

        <p className="relative mt-12 text-center text-[10px] uppercase tracking-[.25em] text-[#D4AF37]/55">
          Uma noite para guardar no coração
        </p>
      </div>
    </main>
  )
}
