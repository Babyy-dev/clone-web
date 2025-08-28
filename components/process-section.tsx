"use client"

import { Button } from "@/components/ui/button"
import { Smartphone, Calculator, MessageCircle } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function ProcessSection() {
  const { t } = useLanguage()

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-12">{t("process.title")}</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Step 01 */}
          <div className="text-center space-y-4 md:space-y-6 sm:col-span-2 lg:col-span-1">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold text-blue-100 mb-3 md:mb-4">01</div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                <div className="bg-white p-3 md:p-4 rounded-lg shadow-lg border-2 border-orange-200">
                  <Smartphone className="w-8 md:w-12 h-8 md:h-12 text-orange-500 mx-auto" />
                </div>
              </div>
            </div>
            <div className="pt-6 md:pt-8">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{t("process.step1.title")}</h3>
              <p className="text-gray-600 text-sm md:text-base px-2">{t("process.step1.description")}</p>
            </div>
          </div>

          {/* Step 02 */}
          <div className="text-center space-y-4 md:space-y-6">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold text-blue-100 mb-3 md:mb-4">02</div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                <div className="bg-white p-3 md:p-4 rounded-lg shadow-lg border-2 border-blue-200">
                  <Calculator className="w-8 md:w-12 h-8 md:h-12 text-blue-500 mx-auto" />
                </div>
              </div>
            </div>
            <div className="pt-6 md:pt-8">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{t("process.step2.title")}</h3>
              <p className="text-gray-600 text-sm md:text-base px-2">{t("process.step2.description")}</p>
            </div>
          </div>

          {/* Step 03 */}
          <div className="text-center space-y-4 md:space-y-6">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold text-blue-100 mb-3 md:mb-4">03</div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                <div className="bg-white p-3 md:p-4 rounded-lg shadow-lg border-2 border-green-200">
                  <MessageCircle className="w-8 md:w-12 h-8 md:h-12 text-green-500 mx-auto" />
                </div>
              </div>
            </div>
            <div className="pt-6 md:pt-8">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{t("process.step3.title")}</h3>
              <p className="text-gray-600 text-sm md:text-base px-2">{t("process.step3.description")}</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 md:mt-12">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 md:px-8 py-2.5 md:py-3 text-base md:text-lg">
            {t("process.cta.button")}
          </Button>
          <p className="text-xs md:text-sm text-gray-500 mt-3 md:mt-4 px-4">
            ※ 診断結果は、住宅金融支援機構の調査に基づく推計値です。実際の借り換え効果とは異なる場合があります。
          </p>
        </div>
      </div>
    </section>
  )
}
