"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

type Language = "ja" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  ja: {
    // Header
    logo: "モゲチェック",
    content: "コンテンツ",
    diagnosis: "住宅ローン診断",
    news: "コラム・ニュース",
    about: "モゲチェックについて",
    app: "アプリ",
    phoneConsult: "電話相談する",
    freeDiagnosis: "無料診断",
    login: "ログイン",
    signup: "新規登録",

    // Navigation Dropdowns
    loanTypes: "ローンの種類",
    refinance: "借り換え",
    newPurchase: "新規購入",
    investment: "投資用",
    services: "サービス",
    simulation: "シミュレーション",
    consultation: "相談",
    ranking: "ランキング",

    // Hero Section
    heroTitle: "住宅ローンの支払いを減らそう！",
    heroSubtitle: "モゲチェック",
    heroDescription: "住宅ローンの見直しで毎月の支払いを削減",
    startDiagnosis: "無料診断をはじめる",
    phoneConsultation: "電話で相談する",
    savingsText: "毎月1万円の削減も可能",
    monthlyReduction: "年間最大12万円の削減",
    trustBadge1: "ご利用者数",
    trustBadge2: "マッチング",
    trustBadge3: "オンライン",

    // Process Section
    process: {
      title: "住宅ローン診断",
      subtitle: "3つのステップで簡単診断",
      step1: {
        title: "スマホで簡単診断",
        description: "現在のローン情報を入力するだけ",
        detail: "約3分で完了。面倒な書類は不要です。",
      },
      step2: {
        title: "AIがデータ分析",
        description: "200万件のデータから最適プランを提案",
        detail: "金利・手数料・保険まで総合的に比較します。",
      },
      step3: {
        title: "プロが無料サポート",
        description: "専門スタッフが手続きを完全サポート",
        detail: "面倒な手続きはすべてお任せください。",
      },
      cta: {
        title: "住宅ローン診断で毎月の支払いを削減",
        description: "無料診断で最適な住宅ローンを見つけましょう",
        button: "無料診断をはじめる",
      },
    },

    // Ranking Section
    ranking: {
      title: "住宅ローン借り換えランキング",
      subtitle: "2024年12月最新版",
      categories: {
        all: "総合",
        fixed: "固定金利",
        variable: "変動金利",
        mixed: "固定期間選択",
      },
      rateTypes: {
        variable: "変動金利",
        fixed: "固定金利",
        mixed: "固定期間選択",
      },
      features: {
        noFee: "手数料無料",
        fastApproval: "最短即日審査",
        onlineComplete: "ネット完結",
        cancerSupport: "がん50%保障",
        allDisease: "全疾病保障",
        naturalDisaster: "自然災害保障",
        webComplete: "WEB完結",
        flexiblePayment: "一部繰上返済手数料無料",
        lowFee: "保証料無料",
      },
      descriptions: {
        sbi: "住宅ローンの借り換えで人気No.1",
        au: "がん50%保障団信が無料付帯",
        paypay: "業界最低水準の金利を実現",
      },
      rateNote: "年利・保証料込み",
      applyButton: "公式サイトを見る",
      moreButton: "住宅ローンランキングをもっと見る",
      process: {
        step1: "モゲチェック\nアプリ",
        step2: "事前審査",
        step3: "住宅ローン\n申込",
        step4: "住宅ローン\n契約",
      },
    },

    // Simulation Section
    simulation: {
      title: "住宅ローンシミュレーション",
      subtitle: "借り換えメリット診断シミュレーション",
      description: "現在のローン情報を入力するだけで、借り換えによる削減効果をシミュレーションできます。",
      button: "シミュレーションする",
      note: "※シミュレーション結果は目安です",
    },

    // News Section
    news: {
      title: "住宅ローン金利最新情報",
      subtitle: "2024年12月更新",
      campaign: {
        title: "住宅ローンキャンペーン実施中",
        rate: "0.59",
        description: "期間限定特別金利",
      },
    },

    // Footer
    company: "会社概要",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    contact: "お問い合わせ",
    copyright: "© 2024 モゲチェック. All rights reserved.",
    footerServices: "サービス",
    footerSupport: "サポート",
    footerCompany: "会社情報",

    // Auth Pages
    loginTitle: "ログイン",
    signupTitle: "新規登録",
    email: "メールアドレス",
    password: "パスワード",
    confirmPassword: "パスワード確認",
    loginWithGoogle: "Googleでログイン",
    loginWithGithub: "GitHubでログイン",
    loginWithEmail: "メールアドレスでログイン",
    signupWithGoogle: "Googleで登録",
    signupWithGithub: "GitHubで登録",
    signupWithEmail: "メールアドレスで登録",
    forgotPassword: "パスワードを忘れた方",
    noAccount: "アカウントをお持ちでない方",
    hasAccount: "すでにアカウントをお持ちの方",
    createAccount: "アカウント作成",

    // Free Diagnosis Flow
    diagnosisFlow: "無料診断の流れ",
    currentLoanInfo: "現在のローン情報",
    loanAmount: "借入金額",
    interestRateInput: "金利",
    remainingYears: "残り年数",
    monthlyPayment: "月々の支払い",
    calculateSavings: "削減額を計算",
  },
  en: {
    // Header
    logo: "MogeCheck",
    content: "Content",
    diagnosis: "Loan Diagnosis",
    news: "News & Articles",
    about: "About MogeCheck",
    app: "App",
    phoneConsult: "Phone Consultation",
    freeDiagnosis: "Free Diagnosis",
    login: "Login",
    signup: "Sign Up",

    // Navigation Dropdowns
    loanTypes: "Loan Types",
    refinance: "Refinance",
    newPurchase: "New Purchase",
    investment: "Investment",
    services: "Services",
    simulation: "Simulation",
    consultation: "Consultation",
    ranking: "Ranking",

    // Hero Section
    heroTitle: "Reduce Your Mortgage Payments!",
    heroSubtitle: "MogeCheck",
    heroDescription: "Save money monthly by reviewing your mortgage loan",
    startDiagnosis: "Start Free Diagnosis",
    phoneConsultation: "Phone Consultation",
    savingsText: "Save up to ¥10,000 monthly",
    monthlyReduction: "Up to ¥120,000 annual savings",
    trustBadge1: "Users",
    trustBadge2: "Matching",
    trustBadge3: "Online",

    // Process Section
    process: {
      title: "Mortgage Loan Diagnosis",
      subtitle: "Simple 3-Step Diagnosis",
      step1: {
        title: "Simple Mobile Diagnosis",
        description: "Just enter your current loan information",
        detail: "Takes about 3 minutes. No paperwork required.",
      },
      step2: {
        title: "AI Data Analysis",
        description: "Optimal plan from 2 million data points",
        detail: "Comprehensive comparison of rates, fees, and insurance.",
      },
      step3: {
        title: "Professional Free Support",
        description: "Expert staff provides complete support",
        detail: "Leave all the complicated procedures to us.",
      },
      cta: {
        title: "Reduce Monthly Payments with Mortgage Diagnosis",
        description: "Find the optimal mortgage loan with free diagnosis",
        button: "Start Free Diagnosis",
      },
    },

    // Ranking Section
    ranking: {
      title: "Mortgage Refinance Ranking",
      subtitle: "Latest December 2024",
      categories: {
        all: "Overall",
        fixed: "Fixed Rate",
        variable: "Variable Rate",
        mixed: "Fixed Period",
      },
      rateTypes: {
        variable: "Variable Rate",
        fixed: "Fixed Rate",
        mixed: "Fixed Period",
      },
      features: {
        noFee: "No Fees",
        fastApproval: "Same-day Approval",
        onlineComplete: "Online Complete",
        cancerSupport: "50% Cancer Coverage",
        allDisease: "All Disease Coverage",
        naturalDisaster: "Natural Disaster Coverage",
        webComplete: "Web Complete",
        flexiblePayment: "Free Partial Prepayment",
        lowFee: "No Guarantee Fee",
      },
      descriptions: {
        sbi: "Most popular for mortgage refinancing",
        au: "Free 50% cancer coverage included",
        paypay: "Industry's lowest interest rates",
      },
      rateNote: "Annual rate, guarantee fee included",
      applyButton: "View Official Site",
      moreButton: "View More Mortgage Rankings",
      process: {
        step1: "MogeCheck\nApp",
        step2: "Pre-screening",
        step3: "Mortgage\nApplication",
        step4: "Mortgage\nContract",
      },
    },

    // Simulation Section
    simulation: {
      title: "Mortgage Loan Simulation",
      subtitle: "Refinance Benefit Diagnosis Simulation",
      description: "Simply enter your current loan information to simulate the savings from refinancing.",
      button: "Start Simulation",
      note: "※Simulation results are estimates",
    },

    // News Section
    news: {
      title: "Latest Mortgage Rate Information",
      subtitle: "Updated December 2024",
      campaign: {
        title: "Mortgage Loan Campaign Now Running",
        rate: "0.59",
        description: "Limited-time special rate",
      },
    },

    // Footer
    company: "Company Info",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    contact: "Contact Us",
    copyright: "© 2024 MogeCheck. All rights reserved.",
    footerServices: "Services",
    footerSupport: "Support",
    footerCompany: "Company",

    // Auth Pages
    loginTitle: "Login",
    signupTitle: "Sign Up",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    loginWithGoogle: "Login with Google",
    loginWithGithub: "Login with GitHub",
    loginWithEmail: "Login with Email",
    signupWithGoogle: "Sign up with Google",
    signupWithGithub: "Sign up with GitHub",
    signupWithEmail: "Sign up with Email",
    forgotPassword: "Forgot Password?",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    createAccount: "Create Account",

    // Free Diagnosis Flow
    diagnosisFlow: "Free Diagnosis Process",
    currentLoanInfo: "Current Loan Information",
    loanAmount: "Loan Amount",
    interestRateInput: "Interest Rate",
    remainingYears: "Remaining Years",
    monthlyPayment: "Monthly Payment",
    calculateSavings: "Calculate Savings",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ja")

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = translations[language]

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k]
      } else {
        return key // Return the key if translation not found
      }
    }

    return typeof value === "string" ? value : key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
