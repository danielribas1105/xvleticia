import CountdownSection from "@/components/layout/countdown-section"
import Footer from "@/components/layout/footer"
import HeaderSection from "@/components/layout/header-section"
import InformationSection from "@/components/layout/information-section"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6EAD1] text-[#3B1F1F]">
      <HeaderSection />
      <CountdownSection />
      <InformationSection />
      <Footer />
    </main>
  )
}
