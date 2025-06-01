"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Bell, Check } from "lucide-react"
import { type ReminderTime, saveReminderPreferences, getReminderPreferences } from "@/app/actions/email-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface EmailReminderSettingsProps {
  userId: string
  meetingId: string
  meetingDetails: any
}

export function EmailReminderSettings({ userId, meetingId, meetingDetails }: EmailReminderSettingsProps) {
  const [enabled, setEnabled] = useState(true)
  const [reminderTimes, setReminderTimes] = useState<ReminderTime[]>(["1day"])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [initialLoad, setInitialLoad] = useState(true)

  // Load existing preferences
  useEffect(() => {
    async function loadPreferences() {
      const prefs = await getReminderPreferences(userId, meetingId)
      if (prefs) {
        setEnabled(prefs.enabled)
        setReminderTimes(prefs.reminderTimes)
      }
      setInitialLoad(false)
    }

    loadPreferences()
  }, [userId, meetingId])

  const handleReminderTimeToggle = (time: ReminderTime) => {
    setReminderTimes((prev) => {
      if (prev.includes(time)) {
        return prev.filter((t) => t !== time)
      } else {
        return [...prev, time]
      }
    })
  }

  const savePreferences = async () => {
    setLoading(true)
    try {
      await saveReminderPreferences(userId, meetingId, reminderTimes, enabled)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error) {
      console.error("Error saving preferences:", error)
    } finally {
      setLoading(false)
    }
  }

  if (initialLoad) {
    return <div className="p-4 text-center text-gray-400">Loading reminder settings...</div>
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Bell size={18} className="text-blue-400" />
          Email Reminders
        </CardTitle>
        <CardDescription className="text-gray-400">
          Get notified before your meeting with {meetingDetails.mentorName}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="enable-reminders"
              checked={enabled}
              onCheckedChange={(checked) => setEnabled(checked as boolean)}
            />
            <Label htmlFor="enable-reminders" className="text-white">
              Enable email reminders
            </Label>
          </div>

          <div className={`space-y-3 mt-4 ${!enabled ? "opacity-50" : ""}`}>
            <p className="text-sm text-gray-400">Send me a reminder:</p>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="1hour"
                checked={reminderTimes.includes("1hour")}
                disabled={!enabled}
                onCheckedChange={() => handleReminderTimeToggle("1hour")}
              />
              <Label htmlFor="1hour" className="text-gray-300">
                1 hour before the meeting
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="3hours"
                checked={reminderTimes.includes("3hours")}
                disabled={!enabled}
                onCheckedChange={() => handleReminderTimeToggle("3hours")}
              />
              <Label htmlFor="3hours" className="text-gray-300">
                3 hours before the meeting
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="1day"
                checked={reminderTimes.includes("1day")}
                disabled={!enabled}
                onCheckedChange={() => handleReminderTimeToggle("1day")}
              />
              <Label htmlFor="1day" className="text-gray-300">
                1 day before the meeting
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="2days"
                checked={reminderTimes.includes("2days")}
                disabled={!enabled}
                onCheckedChange={() => handleReminderTimeToggle("2days")}
              />
              <Label htmlFor="2days" className="text-gray-300">
                2 days before the meeting
              </Label>
            </div>
          </div>

          <Button onClick={savePreferences} disabled={loading} className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
            {loading ? "Saving..." : "Save Reminder Settings"}
          </Button>

          {success && (
            <div className="mt-2 text-green-400 text-sm flex items-center justify-center gap-2">
              <Check size={16} />
              Reminder settings saved successfully!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
