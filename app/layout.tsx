import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Hammad Anjum",
  description:
    "Experiments, projects, learning in public, community events, and previous work by Hammad Anjum.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} min-h-dvh bg-background font-sans text-foreground`}
      >
        {children}
      </body>
    </html>
  )
}
