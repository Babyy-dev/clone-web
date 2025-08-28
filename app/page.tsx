import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ProcessSection from "@/components/process-section"
import RankingSection from "@/components/ranking-section"
import ProcessFlow from "@/components/process-flow"
import SimulationSection from "@/components/simulation-section"
import NewsSection from "@/components/news-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <HeroSection />
      <ProcessSection />
      <RankingSection />
      <ProcessFlow />
      <SimulationSection />
      <NewsSection />
      <Footer />
    </main>
  )
}
