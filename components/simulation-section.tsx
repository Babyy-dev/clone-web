"use client"

import { useLanguage } from "@/contexts/language-context"

export default function SimulationSection() {
  const { t } = useLanguage()

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{t("simulation.title")}</h2>

        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg p-8 text-center">
          <div className="text-white">
            <h3 className="text-2xl font-bold mb-4">{t("news.campaign.title")}</h3>
            <div className="text-4xl font-bold mb-2">
              住宅ローン金利 <span className="text-5xl">{t("news.campaign.rate")}</span>
              <span className="text-2xl">%</span>
            </div>
            <p className="text-lg mb-6">{t("simulation.subtitle")}</p>
            <div className="bg-red-500 text-white px-6 py-2 rounded-full inline-block font-bold">
              {t("news.campaign.description")}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
