"use client"

import { Smartphone, MessageSquare, FileText } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function DiagnosisProcess() {
  const { t } = useLanguage()

  const steps = [
    {
      number: "01",
      icon: <Smartphone className="w-12 h-12 text-orange-500" />,
      title: t("process.step1.title"),
      description: t("process.step1.description"),
      detail: t("process.step1.detail"),
      image: "/placeholder.svg?height=300&width=250&text=Mobile+App+Interface",
    },
    {
      number: "02",
      icon: <MessageSquare className="w-12 h-12 text-blue-500" />,
      title: t("process.step2.title"),
      description: t("process.step2.description"),
      detail: t("process.step2.detail"),
      image: "/placeholder.svg?height=300&width=250&text=Data+Analysis+Screen",
    },
    {
      number: "03",
      icon: <FileText className="w-12 h-12 text-green-500" />,
      title: t("process.step3.title"),
      description: t("process.step3.description"),
      detail: t("process.step3.detail"),
      image: "/placeholder.svg?height=300&width=250&text=Professional+Report",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t("process.title")}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t("process.subtitle")}</p>
        </div>

        {/* Process steps */}
        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="text-6xl font-bold text-gray-200">{step.number}</div>
                  <div>{step.icon}</div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">{step.title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">{step.description}</p>
                  <p className="text-sm text-gray-500">{step.detail}</p>
                </div>
              </div>

              {/* Image */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <img
                    src={step.image || "/placeholder.svg"}
                    alt={step.title}
                    className="w-full h-auto rounded-2xl shadow-lg"
                  />

                  {/* Decorative elements */}
                  <div
                    className={`absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-20 ${
                      index === 0 ? "bg-orange-400" : index === 1 ? "bg-blue-400" : "bg-green-400"
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-orange-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{t("process.cta.title")}</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">{t("process.cta.description")}</p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
              {t("process.cta.button")}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
