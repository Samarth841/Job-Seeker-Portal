import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import JobListings from "@/components/job-listings"
import Link from "next/link"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Job Listings | Career Glimpse",
  description: "Find and apply for jobs that match your skills",
}

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">Available Job Opportunities</h1>
        <div className="flex justify-center mb-8">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/job-alerts">
              <Bell className="h-4 w-4 mr-2" />
              Set Up Job Alerts
            </Link>
          </Button>
        </div>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Apply for positions that match your skills and career goals. Our courses have prepared you for these in-demand
          roles.
        </p>

        <JobListings />
      </main>
    </div>
  )
}
