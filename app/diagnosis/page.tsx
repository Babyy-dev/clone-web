"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/contexts/language-context"
import { Calculator, TrendingDown, CheckCircle } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function DiagnosisPage() {
  const { t } = useLanguage()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    loanAmount: "",
    interestRate: "",
    remainingYears: "",
    monthlyPayment: "",
  })
  const [results, setResults] = useState<{
    potentialSavings: number
    newMonthlyPayment: number
    totalSavings: number
  } | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleCalculate = () => {
    // Simple calculation logic for demonstration
    const loanAmount = Number.parseFloat(formData.loanAmount) || 0
    const currentRate = Number.parseFloat(formData.interestRate) || 0
    const years = Number.parseFloat(formData.remainingYears) || 0

    // Assume we can get 0.5% better rate
    const newRate = Math.max(0.1, currentRate - 0.5)
    const monthlyRate = newRate / 100 / 12
    const totalPayments = years * 12

    const newMonthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1)
    const currentMonthlyPayment = Number.parseFloat(formData.monthlyPayment) || 0
    const monthlySavings = currentMonthlyPayment - newMonthlyPayment
    const totalSavings = monthlySavings * totalPayments

    setResults({
      potentialSavings: monthlySavings,
      newMonthlyPayment,
      totalSavings,
    })
    setCurrentStep(3)
  }

  const progressPercentage = (currentStep / 3) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{t("diagnosisFlow")}</h1>
            <Progress value={progressPercentage} className="w-full max-w-md mx-auto" />
            <p className="text-sm text-gray-600 mt-2">Step {currentStep} of 3</p>
          </div>

          {currentStep === 1 && (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="w-6 h-6 mr-2 text-blue-600" />
                  {t("currentLoanInfo")}
                </CardTitle>
                <CardDescription>Please enter your current mortgage loan information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("loanAmount")} (¥)</label>
                    <Input
                      type="number"
                      placeholder="30,000,000"
                      value={formData.loanAmount}
                      onChange={(e) => handleInputChange("loanAmount", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("interestRateInput")} (%)</label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="1.5"
                      value={formData.interestRate}
                      onChange={(e) => handleInputChange("interestRate", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("remainingYears")}</label>
                    <Input
                      type="number"
                      placeholder="25"
                      value={formData.remainingYears}
                      onChange={(e) => handleInputChange("remainingYears", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("monthlyPayment")} (¥)</label>
                    <Input
                      type="number"
                      placeholder="120,000"
                      value={formData.monthlyPayment}
                      onChange={(e) => handleInputChange("monthlyPayment", e.target.value)}
                    />
                  </div>
                </div>
                <Button
                  onClick={handleNextStep}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={
                    !formData.loanAmount ||
                    !formData.interestRate ||
                    !formData.remainingYears ||
                    !formData.monthlyPayment
                  }
                >
                  Next Step
                </Button>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingDown className="w-6 h-6 mr-2 text-green-600" />
                  {t("calculateSavings")}
                </CardTitle>
                <CardDescription>We'll analyze your loan and find the best refinancing options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-4">Your Current Loan Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Loan Amount:</span>
                      <p className="font-medium">¥{Number.parseInt(formData.loanAmount).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Interest Rate:</span>
                      <p className="font-medium">{formData.interestRate}%</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Remaining Years:</span>
                      <p className="font-medium">{formData.remainingYears} years</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Monthly Payment:</span>
                      <p className="font-medium">¥{Number.parseInt(formData.monthlyPayment).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                <Button onClick={handleCalculate} className="w-full bg-green-600 hover:bg-green-700">
                  {t("calculateSavings")}
                </Button>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && results && (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2 text-green-600" />
                  Diagnosis Results
                </CardTitle>
                <CardDescription>Here's how much you could save with refinancing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <h4 className="font-semibold text-green-800">Monthly Savings</h4>
                    <p className="text-2xl font-bold text-green-600">
                      ¥{Math.round(results.potentialSavings).toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <h4 className="font-semibold text-blue-800">New Monthly Payment</h4>
                    <p className="text-2xl font-bold text-blue-600">
                      ¥{Math.round(results.newMonthlyPayment).toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg text-center">
                    <h4 className="font-semibold text-purple-800">Total Savings</h4>
                    <p className="text-2xl font-bold text-purple-600">
                      ¥{Math.round(results.totalSavings).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">Next Steps</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                      Free consultation with our mortgage experts
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                      Compare offers from multiple banks
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                      Complete application support
                    </li>
                  </ul>
                </div>

                <div className="flex gap-4">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">Schedule Consultation</Button>
                  <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setCurrentStep(1)}>
                    Start Over
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
