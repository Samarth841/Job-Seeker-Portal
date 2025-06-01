"use server"

import { revalidatePath } from "next/cache"

// Types for our email reminder functionality
export type ReminderTime = "1hour" | "3hours" | "1day" | "2days"

export interface EmailReminderPreference {
  userId: string
  meetingId: string
  reminderTimes: ReminderTime[]
  enabled: boolean
}

// Mock database for storing reminder preferences
const reminderPreferences: EmailReminderPreference[] = []

// Function to save reminder preferences
export async function saveReminderPreferences(
  userId: string,
  meetingId: string,
  reminderTimes: ReminderTime[],
  enabled: boolean,
): Promise<{ success: boolean; message: string }> {
  try {
    // Check if preference already exists
    const existingIndex = reminderPreferences.findIndex(
      (pref) => pref.userId === userId && pref.meetingId === meetingId,
    )

    if (existingIndex >= 0) {
      // Update existing preference
      reminderPreferences[existingIndex] = {
        userId,
        meetingId,
        reminderTimes,
        enabled,
      }
    } else {
      // Add new preference
      reminderPreferences.push({
        userId,
        meetingId,
        reminderTimes,
        enabled,
      })
    }

    // In a real application, we would schedule the actual email reminders here
    // based on the meeting time and the selected reminder times

    revalidatePath("/mentor-connect/meeting")
    return { success: true, message: "Reminder preferences saved successfully" }
  } catch (error) {
    console.error("Error saving reminder preferences:", error)
    return { success: false, message: "Failed to save reminder preferences" }
  }
}

// Function to get reminder preferences
export async function getReminderPreferences(
  userId: string,
  meetingId: string,
): Promise<EmailReminderPreference | null> {
  try {
    const preference = reminderPreferences.find((pref) => pref.userId === userId && pref.meetingId === meetingId)
    return preference || null
  } catch (error) {
    console.error("Error getting reminder preferences:", error)
    return null
  }
}

// Function to simulate sending an email (in a real app, this would use an email service)
export async function sendEmailReminder(
  email: string,
  meetingDetails: any,
): Promise<{ success: boolean; message: string }> {
  try {
    // In a real application, this would connect to an email service like SendGrid, AWS SES, etc.
    console.log(`Sending email reminder to ${email} for meeting with ${meetingDetails.mentorName}`)

    // Simulate successful email sending
    return { success: true, message: "Email reminder sent successfully" }
  } catch (error) {
    console.error("Error sending email reminder:", error)
    return { success: false, message: "Failed to send email reminder" }
  }
}
