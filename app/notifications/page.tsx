import type React from "react"
import DashboardHeader from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookMarked, Calendar, Clock, Award, Check } from "lucide-react"

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Notifications</h1>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="jobs">Jobs</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>All Notifications</span>
                  <Button variant="outline" size="sm" className="text-sm">
                    Mark all as read
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Today */}
                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Today</h3>
                  <div className="space-y-2">
                    <NotificationItem
                      icon={<BookMarked className="h-5 w-5 text-blue-400" />}
                      title="New Course Available"
                      message="Advanced React Development course is now available"
                      time="10 minutes ago"
                      unread
                    />
                    <NotificationItem
                      icon={<Calendar className="h-5 w-5 text-green-400" />}
                      title="Interview Invitation"
                      message="You have been invited to interview with TechCorp"
                      time="2 hours ago"
                      unread
                    />
                  </div>
                </div>

                {/* Yesterday */}
                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Yesterday</h3>
                  <div className="space-y-2">
                    <NotificationItem
                      icon={<Clock className="h-5 w-5 text-yellow-400" />}
                      title="Assignment Due"
                      message="Your JavaScript Fundamentals assignment is due tomorrow"
                      time="Yesterday"
                    />
                  </div>
                </div>

                {/* Earlier */}
                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Earlier</h3>
                  <div className="space-y-2">
                    <NotificationItem
                      icon={<Award className="h-5 w-5 text-purple-400" />}
                      title="Course Completion"
                      message="Congratulations! You've completed the Web Development Basics course"
                      time="3 days ago"
                    />
                    <NotificationItem
                      icon={<BookMarked className="h-5 w-5 text-blue-400" />}
                      title="New Study Material"
                      message="New study materials for Data Structures have been added"
                      time="5 days ago"
                    />
                    <NotificationItem
                      icon={<Calendar className="h-5 w-5 text-green-400" />}
                      title="Job Application Update"
                      message="Your application for Frontend Developer at InnoTech has been reviewed"
                      time="1 week ago"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="courses">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Course Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <NotificationItem
                  icon={<BookMarked className="h-5 w-5 text-blue-400" />}
                  title="New Course Available"
                  message="Advanced React Development course is now available"
                  time="10 minutes ago"
                  unread
                />
                <NotificationItem
                  icon={<Clock className="h-5 w-5 text-yellow-400" />}
                  title="Assignment Due"
                  message="Your JavaScript Fundamentals assignment is due tomorrow"
                  time="Yesterday"
                />
                <NotificationItem
                  icon={<Award className="h-5 w-5 text-purple-400" />}
                  title="Course Completion"
                  message="Congratulations! You've completed the Web Development Basics course"
                  time="3 days ago"
                />
                <NotificationItem
                  icon={<BookMarked className="h-5 w-5 text-blue-400" />}
                  title="New Study Material"
                  message="New study materials for Data Structures have been added"
                  time="5 days ago"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Job Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <NotificationItem
                  icon={<Calendar className="h-5 w-5 text-green-400" />}
                  title="Interview Invitation"
                  message="You have been invited to interview with TechCorp"
                  time="2 hours ago"
                  unread
                />
                <NotificationItem
                  icon={<Calendar className="h-5 w-5 text-green-400" />}
                  title="Job Application Update"
                  message="Your application for Frontend Developer at InnoTech has been reviewed"
                  time="1 week ago"
                />
                <NotificationItem
                  icon={<Calendar className="h-5 w-5 text-green-400" />}
                  title="New Job Match"
                  message="We found 3 new jobs that match your profile"
                  time="2 weeks ago"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>System Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <NotificationItem
                  icon={<Clock className="h-5 w-5 text-gray-400" />}
                  title="Password Reset"
                  message="Your password was reset successfully"
                  time="2 weeks ago"
                />
                <NotificationItem
                  icon={<Clock className="h-5 w-5 text-gray-400" />}
                  title="Account Update"
                  message="Your account details have been updated"
                  time="1 month ago"
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

interface NotificationItemProps {
  icon: React.ReactNode
  title: string
  message: string
  time: string
  unread?: boolean
}

function NotificationItem({ icon, title, message, time, unread = false }: NotificationItemProps) {
  return (
    <div
      className={`flex p-3 rounded-lg ${unread ? "bg-gray-800" : "bg-gray-900"} hover:bg-gray-800 transition-colors`}
    >
      <div className="mr-3 mt-1">{icon}</div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className="text-sm font-medium">{title}</h4>
          {unread && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full"
            >
              <Check className="h-3 w-3" />
              <span className="sr-only">Mark as read</span>
            </Button>
          )}
        </div>
        <p className="text-sm text-gray-300 mt-1">{message}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  )
}
