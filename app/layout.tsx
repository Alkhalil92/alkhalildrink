import type React from "react"
import type { Metadata } from "next"
import { Tajawal, Inter } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-tajawal",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "مشروب الخليل | الانتعاش العُماني الأصيل",
  description:
    "قهوة باردة بالباشن فروت في جحلة فخارية. مشروب عماني بارد ومميز للفنادق والمقاهي والأفراد. اطلب عيّنتك المجانية اليوم.",
  keywords:
    "مشروب عماني بارد, قهوة باردة فخار, مشروب الخليل, ضيافة عمانية, قهوة مبتكرة, passion fruit coffee, omani drink",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cn("font-sans antialiased", tajawal.variable, inter.variable)}>{children}</body>
    </html>
  )
}
