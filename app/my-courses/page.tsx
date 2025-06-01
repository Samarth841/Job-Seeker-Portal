import DashboardHeader from "@/components/dashboard-header"
import MyCoursesList from "@/components/my-courses-list"

export default function MyCoursesPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">My Courses</h1>
        <MyCoursesList />
      </main>
    </div>
  )
}
