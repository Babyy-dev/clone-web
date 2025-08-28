"use client"

import { Phone, Menu, X, Globe, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const handleDropdownToggle = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown)
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-lg">{t("logo")}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative">
              <button
                className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => handleDropdownToggle("content")}
              >
                {t("content")}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {activeDropdown === "content" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border z-50">
                  <div className="py-2">
                    <Link href="/refinance" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t("refinance")}
                    </Link>
                    <Link href="/new-purchase" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t("newPurchase")}
                    </Link>
                    <Link href="/investment" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t("investment")}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/diagnosis" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t("diagnosis")}
            </Link>

            <div className="relative">
              <button
                className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => handleDropdownToggle("services")}
              >
                {t("services")}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {activeDropdown === "services" && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border z-50">
                  <div className="py-2">
                    <Link href="/simulation" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t("simulation")}
                    </Link>
                    <Link href="/consultation" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t("consultation")}
                    </Link>
                    <Link href="/ranking" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t("ranking")}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/news" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t("news")}
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t("about")}
            </Link>
            <Link href="/app" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t("app")}
            </Link>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "ja" ? "en" : "ja")}
              className="hidden sm:flex"
            >
              <Globe className="w-4 h-4 mr-1" />
              {language === "ja" ? "EN" : "JP"}
            </Button>

            <Link href="/login">
              <Button variant="ghost" size="sm" className="hidden md:flex">
                {t("login")}
              </Button>
            </Link>

            <Button variant="outline" size="sm" className="hidden md:flex bg-transparent">
              <Phone className="w-4 h-4 mr-2" />
              {t("phoneConsult")}
            </Button>

            <Link href="/login">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-black text-sm md:text-base px-3 md:px-4">
                {t("freeDiagnosis")}
              </Button>
            </Link>

            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <nav className="py-4 space-y-4">
              <div className="space-y-2">
                <div className="font-medium text-gray-900 px-2">{t("loanTypes")}</div>
                <Link href="/refinance" className="block pl-4 text-gray-700 hover:text-blue-600 transition-colors">
                  {t("refinance")}
                </Link>
                <Link href="/new-purchase" className="block pl-4 text-gray-700 hover:text-blue-600 transition-colors">
                  {t("newPurchase")}
                </Link>
                <Link href="/investment" className="block pl-4 text-gray-700 hover:text-blue-600 transition-colors">
                  {t("investment")}
                </Link>
              </div>

              <Link href="/diagnosis" className="block text-gray-700 hover:text-blue-600 transition-colors">
                {t("diagnosis")}
              </Link>

              <div className="space-y-2">
                <div className="font-medium text-gray-900 px-2">{t("services")}</div>
                <Link href="/simulation" className="block pl-4 text-gray-700 hover:text-blue-600 transition-colors">
                  {t("simulation")}
                </Link>
                <Link href="/consultation" className="block pl-4 text-gray-700 hover:text-blue-600 transition-colors">
                  {t("consultation")}
                </Link>
                <Link href="/ranking" className="block pl-4 text-gray-700 hover:text-blue-600 transition-colors">
                  {t("ranking")}
                </Link>
              </div>

              <Link href="/news" className="block text-gray-700 hover:text-blue-600 transition-colors">
                {t("news")}
              </Link>
              <Link href="/about" className="block text-gray-700 hover:text-blue-600 transition-colors">
                {t("about")}
              </Link>
              <Link href="/app" className="block text-gray-700 hover:text-blue-600 transition-colors">
                {t("app")}
              </Link>

              <div className="pt-4 border-t space-y-3">
                <Link href="/login" className="block">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    {t("login")}
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLanguage(language === "ja" ? "en" : "ja")}
                  className="w-full justify-start"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language === "ja" ? "English" : "日本語"}
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  {t("phoneConsult")}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
