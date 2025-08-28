"use client"

import { Button } from "@/components/ui/button"
import { Shield, Users, Calculator } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-gradient-to-b from-blue-50 via-blue-25 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Mobile Layout - Exact match to uploaded image */}
        <div className="lg:hidden">
          <div className="pt-4 space-y-6">
            <div className="text-center">
              <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-md">
                毎月1万円へらせるかも?!
              </div>
            </div>

            <div className="text-center space-y-2 px-4">
              <h2 className="text-lg font-medium text-gray-800">住宅ローンの支払いを減らそう！</h2>
              <h1 className="text-4xl font-bold text-blue-600 tracking-wide">モゲチェック</h1>
            </div>

            <div className="relative mx-auto max-w-xs px-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-13%20151041-P9ffATOrZqV6hIvjNp6wZRFNPhcPQk.png"
                alt="住宅ローン相談"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>

            <div className="flex gap-3 px-4">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 text-sm font-bold rounded-lg shadow-md">
                住宅ローン
                <br />
                ランキング
              </Button>
              <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 text-sm font-bold rounded-lg shadow-md">
                住宅ローン診断
              </Button>
            </div>

            <div className="flex justify-around pt-8 pb-4 border-t border-gray-200 mt-8 bg-white/80 backdrop-blur-sm">
              <div className="flex flex-col items-center space-y-2">
                <Calculator className="w-6 h-6 text-blue-600" />
                <span className="text-xs text-gray-700 font-medium">シミュレーション</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Shield className="w-6 h-6 text-blue-600" />
                <span className="text-xs text-gray-700 font-medium">マガジン</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Users className="w-6 h-6 text-blue-600" />
                <span className="text-xs text-gray-700 font-medium">マイページ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Exact match to uploaded web image */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-16 items-center min-h-screen py-16">
          <div className="space-y-8 pl-8">
            <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full text-base font-bold shadow-lg">
              毎月1万円へらせるかも?!
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-medium text-gray-800">住宅ローンの支払いを減らそう！</h2>
              <h1 className="text-6xl font-bold text-blue-600 tracking-wide leading-tight">モゲチェック</h1>
            </div>

            <div className="flex gap-6 pt-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 text-lg font-bold rounded-lg shadow-lg">
                住宅ローンランキング
              </Button>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 text-lg font-bold rounded-lg shadow-lg">
                住宅ローン診断
              </Button>
            </div>

            <div className="flex gap-8 pt-6">
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-blue-600" />
                <span className="text-base text-gray-700 font-medium">完全無料</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-blue-600" />
                <span className="text-base text-gray-700 font-medium">チャット</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calculator className="w-6 h-6 text-blue-600" />
                <span className="text-base text-gray-700 font-medium">オンライン</span>
              </div>
            </div>

            <p className="text-sm text-gray-500 pt-4">
              ※ 2024年1月時点、住宅金融支援機構調べ。借り換えによる効果は個人により異なります。
            </p>
          </div>

          <div className="relative pr-8">
            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-13%20151050-dsworSyF664PxTqO4z0bRTfQsqvvGG.png"
                alt="住宅ローン相談"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
