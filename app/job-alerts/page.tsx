import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import JobAlertsManager from "@/components/job-alerts-manager"

export const metadata: Metadata = {
  title: "Job Alerts | Career Glimpse",
  description: "Set up and manage notifications for new job opportunities",
}

export default function JobAlertsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">Job Alerts</h1>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Stay updated with new job opportunities that match your skills and preferences. Get notified when relevant
          positions become available.
        </p>

        <JobAlertsManager />
      </main>
    </div>
  )
}
