import { MapPin, Clock3, CalendarDays, ExternalLink } from "lucide-react"
import SectionContent from "./section-content"
import SectionPage from "./section-page"

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Sal%C3%A3o%20de%20Festas%20Tropical%2C%20Av.%20Monsenhor%20F%C3%A9lix%2C%20255%2C%20Iraj%C3%A1%2C%20Rio%20de%20Janeiro"

export default function InformationSection() {
  return (
    <SectionPage id="evento" className="bg-[#241319] px-6 py-20 text-[#F6EAD1] sm:py-24">
      <SectionContent>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[.3em] text-[#D4AF37]">Anote na agenda</p>
          <h2 className="mt-4 font-title text-4xl text-[#F6EAD1] sm:text-5xl">O grande dia</h2>
          <p className="mt-5 text-base leading-relaxed text-[#F6EAD1]/70">
            Estamos preparando uma noite cheia de encanto para celebrar os XV anos da Letícia.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white/[.04] p-7 text-center">
            <CalendarDays className="mx-auto h-7 w-7 text-[#D4AF37]" aria-hidden="true" />
            <p className="mt-4 text-xs uppercase tracking-[.2em] text-[#D4AF37]">Data</p>
            <p className="mt-2 text-xl font-semibold">19 de março de 2027</p>
            <p className="mt-1 text-sm text-[#F6EAD1]/60">Sexta-feira</p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white/[.04] p-7 text-center">
            <Clock3 className="mx-auto h-7 w-7 text-[#D4AF37]" aria-hidden="true" />
            <p className="mt-4 text-xs uppercase tracking-[.2em] text-[#D4AF37]">Horário</p>
            <p className="mt-2 text-xl font-semibold">20 horas</p>
            <p className="mt-1 text-sm text-[#F6EAD1]/60">Início da celebração</p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white/[.04] p-7 text-center">
            <MapPin className="mx-auto h-7 w-7 text-[#D4AF37]" aria-hidden="true" />
            <p className="mt-4 text-xs uppercase tracking-[.2em] text-[#D4AF37]">Local</p>
            <p className="mt-2 text-xl font-semibold">Salão de Festas Tropical</p>
            <p className="mt-1 text-sm text-[#F6EAD1]/60">Av. Monsenhor Félix, 255 · Irajá</p>
          </div>
        </div>

        <div className="mt-9 text-center">
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 px-6 py-3 text-xs font-semibold uppercase tracking-[.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#241319]">
            Ver localização <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </SectionContent>
    </SectionPage>
  )
}
