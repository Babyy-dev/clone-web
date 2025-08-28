"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export default function RankingSection() {
  const { t } = useLanguage()

  const banks = [
    {
      rank: 1,
      name: "SBI新生銀行",
      nameEn: "SBI Shinsei Bank",
      rate: "0.590",
      period: "variable",
      features: ["cancerSupport", "noFee", "flexiblePayment"],
      logo: "/generic-circular-logo.png",
      description: "sbi",
    },
    {
      rank: 2,
      name: "auじぶん銀行",
      nameEn: "au Jibun Bank",
      rate: "0.590",
      period: "variable",
      features: ["cancerSupport", "noFee", "webComplete"],
      logo: "/au-jibun-bank-logo.png",
      description: "au",
    },
    {
      rank: 3,
      name: "PayPay銀行",
      nameEn: "PayPay Bank",
      rate: "0.600",
      period: "variable",
      features: ["allDisease", "noFee", "flexiblePayment"],
      logo: "/paypay-bank-logo.png",
      description: "paypay",
    },
  ]

  const categories = ["all", "variable", "fixed", "mixed"]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{t("ranking.title")}</h2>
          <p className="text-gray-600">{t("ranking.subtitle")}</p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-sm flex">
            {categories.map((category, index) => (
              <Button
                key={category}
                className={index === 0 ? "bg-blue-600 text-white" : ""}
                variant={index === 0 ? "default" : "ghost"}
              >
                {t(`ranking.categories.${category}`)}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {banks.map((bank) => (
            <div key={bank.rank} className="bg-white rounded-lg shadow-sm border p-4 md:p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-sm">
                      {bank.rank}
                    </div>
                    <img src={bank.logo || "/placeholder.svg"} alt={bank.name} className="h-8 w-20 object-contain" />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">{bank.name}</h3>
                    <p className="text-sm text-gray-600">{t(`ranking.rateTypes.${bank.period}`)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4">
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-red-600">
                      {bank.rate}
                      <span className="text-lg">%</span>
                    </div>
                    <div className="text-sm text-gray-500">{t("ranking.rateNote")}</div>
                  </div>

                  <Button className="bg-red-500 hover:bg-red-600 text-white whitespace-nowrap">
                    {t("ranking.applyButton")}
                  </Button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {bank.features.map((feature, index) => (
                  <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {t(`ranking.features.${feature}`)}
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-600 mt-3">{t(`ranking.descriptions.${bank.description}`)}</p>

              <p className="text-xs text-gray-500 mt-2">
                ※ 2024年12月時点の金利です。金利は毎月見直されます。実際の適用金利は審査結果により決定されます。
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">{t("ranking.moreButton")}</Button>
        </div>

        <div className="mt-16 bg-white rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            {["step1", "step2", "step3", "step4"].map((step, index) => (
              <div key={step} className="flex items-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                    <span className="text-2xl">📱</span>
                  </div>
                  <p className="text-sm font-medium whitespace-pre-line">{t(`ranking.process.${step}`)}</p>
                </div>
                {index < 3 && <div className="hidden md:block w-8 h-0.5 bg-blue-200 mx-4"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
