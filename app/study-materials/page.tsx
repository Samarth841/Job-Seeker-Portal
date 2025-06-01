import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import StudyMaterialsContent from "@/components/study-materials-content"

export const metadata: Metadata = {
  title: "Study Materials | Career Glimpse",
  description: "Access comprehensive study materials for your courses",
}

export default function StudyMaterialsPage() {
  return (
    <div className="min-h-screen bg-black">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">Course Study Materials</h1>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Access comprehensive learning resources for your registered courses. These materials are designed to help you
          master the skills needed for your career.
        </p>

        <StudyMaterialsContent />
      </main>
    </div>
  )
}
