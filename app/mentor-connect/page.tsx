import DashboardHeader from "@/components/dashboard-header"
import MentorConnectContent from "@/components/mentor-connect-content"

export default function MentorConnectPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Mentor Connect</h1>
        <p className="text-gray-400 mb-8">Connect with industry professionals to accelerate your career growth</p>
        <MentorConnectContent />
      </main>
    </div>
  )
}
