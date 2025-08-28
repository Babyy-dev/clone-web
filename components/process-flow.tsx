import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Clock, FileText, CreditCard, Home } from "lucide-react"

export default function ProcessFlow() {
  const steps = [
    {
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
      title: "モゲチェック\nアプリ",
      description: "無料診断",
    },
    {
      icon: <FileText className="w-8 h-8 text-blue-600" />,
      title: "事前審査",
      description: "書類提出",
    },
    {
      icon: <CreditCard className="w-8 h-8 text-blue-600" />,
      title: "審査結果BOOK",
      description: "結果確認",
    },
    {
      icon: <Home className="w-8 h-8 text-blue-600" />,
      title: "審査通過BOOK",
      description: "契約手続き",
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "借り換え完了BOOK",
      description: "完了",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">住宅ローンシミュレーション</h2>
          <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
            無料で利用可能
          </div>
        </div>

        {/* Process flow */}
        <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-4 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-3 mx-auto">
                  {step.icon}
                </div>
                <h3 className="font-bold text-sm whitespace-pre-line mb-1">{step.title}</h3>
                <p className="text-xs text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && <ArrowRight className="w-6 h-6 text-gray-400 mx-4 hidden md:block" />}
            </div>
          ))}
        </div>

        <div className="text-center space-y-4">
          <h3 className="text-xl font-bold text-gray-900">借り換えメリットを診断シミュレーション</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            現在の住宅ローンの条件を入力するだけで、借り換えによる月々の返済額削減効果や総返済額の削減効果をシミュレーションできます。
            完全無料でご利用いただけますので、お気軽にお試しください。
          </p>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">シミュレーションする</Button>

          <p className="text-sm text-gray-500">※ シミュレーション結果は参考値です</p>
        </div>
      </div>
    </section>
  )
}
