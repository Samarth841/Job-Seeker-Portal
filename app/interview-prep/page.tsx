import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import InterviewPrepContent from "@/components/interview-prep-content"

export const metadata: Metadata = {
  title: "Interview Preparation | Career Glimpse",
  description: "Resources and tools to help you prepare for job interviews",
}

export default function InterviewPrepPage() {
  return (
    <div className="min-h-screen bg-black">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">Interview Preparation</h1>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Comprehensive resources to help you prepare for job interviews, including common questions, practice
          exercises, and expert tips.
        </p>

        <InterviewPrepContent />
      </main>
    </div>
  )
}
