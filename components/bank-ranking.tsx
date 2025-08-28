"use client"

import { Button } from "@/components/ui/button"
import { Star, TrendingDown, Shield, Clock } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function BankRanking() {
  const { t } = useLanguage()

  const categories = [
    { id: "all", label: t("ranking.categories.all"), active: true },
    { id: "fixed", label: t("ranking.categories.fixed") },
    { id: "variable", label: t("ranking.categories.variable") },
    { id: "mixed", label: t("ranking.categories.mixed") },
  ]

  const banks = [
    {
      rank: 1,
      name: "SBI新生銀行",
      logo: "/placeholder.svg?height=40&width=120&text=SBI+Bank",
      rate: "0.590",
      rateType: t("ranking.rateTypes.variable"),
      features: [t("ranking.features.noFee"), t("ranking.features.fastApproval"), t("ranking.features.onlineComplete")],
      description: t("ranking.descriptions.sbi"),
      color: "bg-yellow-400",
      textColor: "text-yellow-800",
    },
    {
      rank: 2,
      name: "auじぶん銀行",
      logo: "/placeholder.svg?height=40&width=120&text=AU+Bank",
      rate: "0.590",
      rateType: t("ranking.rateTypes.variable"),
      features: [
        t("ranking.features.cancerSupport"),
        t("ranking.features.allDisease"),
        t("ranking.features.naturalDisaster"),
      ],
      description: t("ranking.descriptions.au"),
      color: "bg-blue-500",
      textColor: "text-blue-800",
    },
    {
      rank: 3,
      name: "PayPay銀行",
      logo: "/placeholder.svg?height=40&width=120&text=PayPay+Bank",
      rate: "0.600",
      rateType: t("ranking.rateTypes.variable"),
      features: [
        t("ranking.features.webComplete"),
        t("ranking.features.flexiblePayment"),
        t("ranking.features.lowFee"),
      ],
      description: t("ranking.descriptions.paypay"),
      color: "bg-red-500",
      textColor: "text-red-800",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t("ranking.title")}</h2>
          <p className="text-lg text-gray-600">{t("ranking.subtitle")}</p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                category.active ? "bg-blue-600 text-white" : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Bank cards */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {banks.map((bank) => (
            <div key={bank.rank} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Rank and logo */}
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${bank.color} rounded-full flex items-center justify-center`}>
                      <span className={`text-xl font-bold ${bank.textColor}`}>{bank.rank}</span>
                    </div>
                    <img src={bank.logo || "/placeholder.svg"} alt={bank.name} className="h-10" />
                  </div>

                  {/* Bank info */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{bank.name}</h3>
                        <p className="text-sm text-gray-500">
                          {bank.rateType} • {bank.description}
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="text-3xl font-bold text-gray-900">
                          {bank.rate}
                          <span className="text-lg">%</span>
                        </div>
                        <div className="text-sm text-gray-500">{t("ranking.rateNote")}</div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {bank.features.map((feature, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                        >
                          <Shield className="w-3 h-3 mr-1" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA button */}
                  <div className="lg:ml-6">
                    <Button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 font-semibold w-full lg:w-auto">
                      {t("ranking.applyButton")}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More banks button */}
        <div className="text-center mt-8">
          <Button variant="outline" className="px-8 py-3 bg-transparent">
            {t("ranking.moreButton")}
          </Button>
        </div>

        {/* Process flow indicators */}
        <div className="mt-16">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-16">
            {[
              { icon: <Star className="w-8 h-8" />, label: t("ranking.process.step1") },
              { icon: <TrendingDown className="w-8 h-8" />, label: t("ranking.process.step2") },
              { icon: <Shield className="w-8 h-8" />, label: t("ranking.process.step3") },
              { icon: <Clock className="w-8 h-8" />, label: t("ranking.process.step4") },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-3">
                  {item.icon}
                </div>
                <p className="text-sm text-gray-600 max-w-24">{item.label}</p>
                {index < 3 && <div className="hidden lg:block absolute top-8 left-full w-16 h-0.5 bg-gray-300"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
