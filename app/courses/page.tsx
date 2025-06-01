import type { Metadata } from "next"
import CourseRegistration from "@/components/course-registration"
import DashboardHeader from "@/components/dashboard-header"
import FeatureHighlights from "@/components/feature-highlights"

export const metadata: Metadata = {
  title: "Course Registration | Career Glimpse",
  description: "Register for courses to enhance your career prospects",
}

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-black">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
          Enhance Your Skills with Our Courses
        </h1>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Register for our industry-leading courses designed to help you stand out in the job market. Each course
          includes comprehensive study materials and AI-powered learning assistance.
        </p>

        <CourseRegistration />

        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-6">Learning Features</h2>
          <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-8">
            Our platform offers a variety of interactive learning tools to enhance your educational experience.
          </p>
          <FeatureHighlights />
        </div>
      </main>
    </div>
  )
}
