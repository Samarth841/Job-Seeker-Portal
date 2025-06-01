import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import AboutContent from "@/components/about-content"

export const metadata: Metadata = {
  title: "About Us | Career Glimpse",
  description: "Learn about Career Glimpse, our mission, team, and how we help job seekers succeed",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">About Career Glimpse</h1>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Empowering job seekers with the skills, knowledge, and connections they need to thrive in today's competitive
          job market.
        </p>

        <AboutContent />
      </main>
    </div>
  )
}
