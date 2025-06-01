"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, Menu, User, LogOut, BookOpen, Check, Clock, Calendar, BookMarked, Award } from "lucide-react"

interface DashboardHeaderProps {
  darkMode?: boolean
}

// Sample notification data
const notifications = [
  {
    id: 1,
    title: "New Course Available",
    message: "Advanced React Development course is now available",
    time: "10 minutes ago",
    read: false,
    type: "course",
  },
  {
    id: 2,
    title: "Interview Invitation",
    message: "You have been invited to interview with TechCorp",
    time: "2 hours ago",
    read: false,
    type: "job",
  },
  {
    id: 3,
    title: "Assignment Due",
    message: "Your JavaScript Fundamentals assignment is due tomorrow",
    time: "Yesterday",
    read: true,
    type: "assignment",
  },
  {
    id: 4,
    title: "Course Completion",
    message: "Congratulations! You've completed the Web Development Basics course",
    time: "3 days ago",
    read: true,
    type: "achievement",
  },
]

export default function DashboardHeader({ darkMode = true }: DashboardHeaderProps) {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [userNotifications, setUserNotifications] = useState(notifications)

  const unreadCount = userNotifications.filter((notification) => !notification.read).length

  const markAsRead = (id: number) => {
    setUserNotifications(
      userNotifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    )
  }

  const markAllAsRead = () => {
    setUserNotifications(userNotifications.map((notification) => ({ ...notification, read: true })))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookMarked className="h-4 w-4 text-blue-400" />
      case "job":
        return <Calendar className="h-4 w-4 text-green-400" />
      case "assignment":
        return <Clock className="h-4 w-4 text-yellow-400" />
      case "achievement":
        return <Award className="h-4 w-4 text-purple-400" />
      default:
        return <Bell className="h-4 w-4 text-gray-400" />
    }
  }

  return (
    <header className="bg-gray-900 shadow-gray-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="career_logo.jpg"
                alt="Career Glimpse Logo"
                width={120}
                height={40}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link href="/courses" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
              Courses
            </Link>
            <Link
              href="/study-materials"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
            >
              Study Materials
            </Link>
            <Link
              href="/ai-assistant"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
            >
              AI Assistant
            </Link>
            <Link href="/jobs" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
              Jobs
            </Link>
            <Link
              href="/job-alerts"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
            >
              Job Alerts
            </Link>
            <Link
              href="/mentor-connect"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
            >
              Mentor Connect
            </Link>
            <Link href="/about-us" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
              About Us
            </Link>
            <Link
              href="/mentor-connect/meeting"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
            >
              Mentor Connect
            </Link>
          </nav>

          {/* User Menu & Notifications */}
          <div className="hidden md:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-gray-300 hover:bg-gray-800">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500">
                      <span className="sr-only">{unreadCount} unread notifications</span>
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 bg-gray-800 text-white border-gray-700">
                <DropdownMenuLabel className="flex justify-between items-center">
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={markAllAsRead}
                      className="text-xs text-blue-400 hover:text-blue-300 hover:bg-gray-700 h-7 px-2"
                    >
                      Mark all as read
                    </Button>
                  )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-700" />
                <div className="max-h-[300px] overflow-y-auto">
                  {userNotifications.length > 0 ? (
                    userNotifications.map((notification) => (
                      <div key={notification.id} className="px-2 py-2">
                        <div
                          className={`flex p-2 rounded-lg ${notification.read ? "bg-gray-800" : "bg-gray-700"} hover:bg-gray-700 transition-colors`}
                        >
                          <div className="mr-3 mt-1">{getNotificationIcon(notification.type)}</div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <h4 className="text-sm font-medium">{notification.title}</h4>
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 text-gray-400 hover:text-white hover:bg-gray-600 rounded-full"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  <Check className="h-3 w-3" />
                                  <span className="sr-only">Mark as read</span>
                                </Button>
                              )}
                            </div>
                            <p className="text-xs text-gray-300 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-6 text-center text-gray-400">
                      <p>No notifications</p>
                    </div>
                  )}
                </div>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem
                  onClick={() => router.push("/notifications")}
                  className="justify-center text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                >
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 text-white hover:bg-gray-800">
                  <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center">
                    <User className="h-4 w-4 text-gray-300" />
                  </div>
                  <span className="text-sm font-medium">Samarth Kamat</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-gray-800 text-white border-gray-700">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem className="hover:bg-gray-700">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/my-courses")} className="hover:bg-gray-700">
                  <BookOpen className="mr-2 h-4 w-4" />
                  <span>My Courses</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem onClick={() => router.push("/")} className="hover:bg-gray-700">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:bg-gray-800"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-2 space-y-1">
            <Link
              href="/courses"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              Courses
            </Link>
            <Link
              href="/study-materials"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              Study Materials
            </Link>
            <Link
              href="/ai-assistant"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              AI Assistant
            </Link>
            <Link
              href="/jobs"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              Jobs
            </Link>
            <Link
              href="/job-alerts"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              Job Alerts
            </Link>
            <Link
              href="/mentor-connect"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              Mentor Connect
            </Link>
            <Link
              href="/about-us"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              About Us
            </Link>
            <div className="pt-4 pb-3 border-t border-gray-700">
              <div className="flex items-center px-3">
                <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center">
                  <User className="h-6 w-6 text-gray-300" />
                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-white">Samarth Kamat</div>
                  <div className="text-sm font-medium text-gray-400">kamatsamarth04@gmail.com</div>
                </div>
                <Button variant="ghost" size="icon" className="ml-auto text-gray-300 hover:bg-gray-800">
                  <Bell className="h-5 w-5" />
                </Button>
              </div>
              <div className="mt-3 space-y-1 px-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-gray-300 hover:bg-gray-800"
                  onClick={() => router.push("/")}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
