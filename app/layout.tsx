import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = { title: "Career Glimpse - Job Seeker Portal", description: "Find your dream job, build your skills, and prepare for what’s next with Career Glimpse.", generator: "v0.dev" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="bg-background" suppressHydrationWarning><body><ThemeProvider attribute="class" defaultTheme="dark" enableSystem>{children}</ThemeProvider></body></html>
}
