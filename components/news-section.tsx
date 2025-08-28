"use client"

import { useLanguage } from "@/contexts/language-context"

export default function NewsSection() {
  const { t } = useLanguage()

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{t("news.title")}</h2>

        <div className="text-center">
          <p className="text-gray-600 mb-8">{t("news.subtitle")}</p>

          <div className="bg-blue-600 text-white px-8 py-3 rounded-lg inline-block">
            {t("news.campaign.title")} {t("news.campaign.rate")}%
          </div>

          <p className="text-sm text-gray-500 mt-4">{t("news.campaign.description")}</p>
        </div>
      </div>
    </section>
  )
}
