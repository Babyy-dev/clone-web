"use client"

import { useLanguage } from "@/contexts/language-context"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gray-900 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and description */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-lg">{t("logo")}</span>
            </div>
            <p className="text-gray-400 text-sm">{t("heroDescription")}</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">サービス</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t("diagnosis")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  借り換え相談
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  新規借入相談
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t("app")}
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-semibold mb-4">情報</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t("news")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  金利情報
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  住宅ローンガイド
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  よくある質問
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">会社情報</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t("about")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t("company")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t("contact")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  採用情報
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap justify-center md:justify-start space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                {t("privacy")}
              </a>
              <a href="#" className="hover:text-white transition-colors">
                {t("terms")}
              </a>
              <a href="#" className="hover:text-white transition-colors">
                特定商取引法
              </a>
            </div>
            <p className="text-sm text-gray-400 text-center md:text-right">{t("copyright")}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
