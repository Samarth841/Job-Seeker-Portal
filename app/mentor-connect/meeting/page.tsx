"use client"

import { Button } from "@/components/ui/button"
import DashboardHeader from "@/components/dashboard-header"
import { Calendar, Clock, Video, User, Download } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { EmailReminderSettings } from "@/components/email-reminder-settings"

// Utility function to generate ICS file content
function generateICSContent(meetingDetails: any) {
  // Parse the date string properly
  const [month, day, year] =
    meetingDetails.meetingDate.split("/").length === 3
      ? meetingDetails.meetingDate.split("/")
      : meetingDetails.meetingDate.split(" ")[1].split(",")[0].split("/").length === 3
        ? meetingDetails.meetingDate.split(" ")[1].split(",")[0].split("/")
        : ["4", "25", "2025"] // Fallback to hardcoded date if parsing fails

  // Extract time parts, removing "Today, " if present
  const timeString = meetingDetails.meetingTime.replace("Today, ", "")
  const [startTimeStr, endTimeStr] = timeString.split(" - ")

  // Create date objects for start and end times
  const startDate = new Date(`${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")} ${startTimeStr}`)
  const endDate = new Date(`${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")} ${endTimeStr}`)

  // Format dates for ICS file - manually format to avoid timezone issues
  const formatDate = (date: Date) => {
    try {
      const year = date.getFullYear()
      const month = (date.getMonth() + 1).toString().padStart(2, "0")
      const day = date.getDate().toString().padStart(2, "0")
      const hours = date.getHours().toString().padStart(2, "0")
      const minutes = date.getMinutes().toString().padStart(2, "0")
      const seconds = date.getSeconds().toString().padStart(2, "0")

      return `${year}${month}${day}T${hours}${minutes}${seconds}Z`
    } catch (error) {
      console.error("Date formatting error:", error)
      // Return a fallback date if there's an error
      return "20250425T150000Z"
    }
  }

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `SUMMARY:Mentor Session with ${meetingDetails.mentorName}`,
    `DTSTART:${formatDate(startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    `DESCRIPTION:${meetingDetails.meetingTopic}\\nZoom Meeting ID: ${meetingDetails.meetingId}\\nPasscode: ${meetingDetails.passcode}\\nJoin Zoom: ${meetingDetails.zoomLink}`,
    `LOCATION:Zoom Meeting`,
    "STATUS:CONFIRMED",
    `ORGANIZER;CN=${meetingDetails.mentorName}:mailto:mentor@example.com`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n")

  return icsContent
}

export default function MentorMeetingPage() {
  const [calendarAdded, setCalendarAdded] = useState(false)

  // In a real application, this would be fetched from an API
  const meetingDetails = {
    mentorName: "Sarah Johnson",
    mentorTitle: "Senior Software Engineer at TechCorp",
    meetingTopic: "Career Guidance: Transitioning to Tech",
    meetingTime: "3:00 PM - 4:00 PM EST",
    meetingDate: "04/25/2025", // Changed to a more standard format
    zoomLink: "https://zoom.us/j/1234567890?pwd=abcdefghijklmnopqrstuvwxyz",
    meetingId: "123 456 7890",
    passcode: "mentor123",
  }

  // Mock user ID - in a real app, this would come from authentication
  const userId = "user123"
  // Mock meeting ID - in a real app, this would be a unique identifier
  const meetingId = "meeting456"

  const addToCalendar = () => {
    const icsContent = generateICSContent(meetingDetails)
    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", `mentor-session-${meetingDetails.meetingDate}.ics`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setCalendarAdded(true)
    setTimeout(() => setCalendarAdded(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6">
            <Link href="/mentor-connect" className="text-blue-400 hover:text-blue-300 flex items-center gap-2">
              <span>← Back to Mentor Connect</span>
            </Link>
          </div>

          <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
              <h1 className="text-3xl font-bold text-white">Your Mentor Session is Ready</h1>
              <p className="text-white/80 mt-2">Connect with your mentor and take your career to the next level</p>
            </div>

            <div className="p-6">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-gray-700 flex-shrink-0 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <User size={40} className="text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">{meetingDetails.mentorName}</h2>
                  <p className="text-gray-400">{meetingDetails.mentorTitle}</p>
                  <p className="mt-2 text-white">{meetingDetails.meetingTopic}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-800/50 p-4 rounded-lg flex items-center gap-3">
                  <Calendar className="text-blue-400" size={24} />
                  <div>
                    <p className="text-sm text-gray-400">Date</p>
                    <p className="text-white">{meetingDetails.meetingDate}</p>
                  </div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg flex items-center gap-3">
                  <Clock className="text-blue-400" size={24} />
                  <div>
                    <p className="text-sm text-gray-400">Time</p>
                    <p className="text-white">{meetingDetails.meetingTime}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/30 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-medium text-white mb-4">Meeting Information</h3>
                <div className="grid gap-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Meeting ID:</span>
                    <span className="text-white font-mono">{meetingDetails.meetingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Passcode:</span>
                    <span className="text-white font-mono">{meetingDetails.passcode}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center gap-4">
                <Button
                  className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                  onClick={() => window.open(meetingDetails.zoomLink, "_blank")}
                >
                  <Video size={20} />
                  Join Zoom Meeting Now
                </Button>

                <Button
                  variant="outline"
                  className="w-full py-4 text-md border-gray-700 text-white hover:bg-gray-800 flex items-center justify-center gap-2"
                  onClick={addToCalendar}
                >
                  <Calendar size={18} />
                  Add to Calendar
                </Button>

                {calendarAdded && (
                  <div className="mt-2 text-green-400 text-sm flex items-center gap-2 animate-fade-in">
                    <Download size={16} />
                    Calendar file downloaded successfully!
                  </div>
                )}

                <p className="text-gray-400 text-sm text-center max-w-md">
                  By joining this meeting, you agree to our mentorship guidelines and code of conduct.
                </p>
              </div>
            </div>
          </div>

          {/* Email Reminder Settings */}
          <div className="mt-8">
            <EmailReminderSettings userId={userId} meetingId={meetingId} meetingDetails={meetingDetails} />
          </div>

          <div className="mt-8 bg-gray-900 rounded-lg p-6 border border-gray-800">
            <h3 className="text-lg font-medium text-white mb-4">Before Your Meeting</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Prepare specific questions you'd like to ask your mentor</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Test your audio and video before the meeting starts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Find a quiet place with good internet connection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>Have your resume or portfolio ready if you plan to discuss it</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
