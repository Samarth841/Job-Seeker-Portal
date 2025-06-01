"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Bell,
  Plus,
  Trash2,
  Edit,
  X,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Mail,
  MessageSquare,
  BellRing,
  Building,
} from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

// Types for job alerts
interface JobAlert {
  id: string
  name: string
  keywords: string[]
  locations: string[]
  jobTypes: string[]
  minSalary: number
  frequency: "daily" | "weekly" | "instant"
  notificationMethods: ("email" | "push" | "sms")[]
  active: boolean
  createdAt: string
}

// Sample job alerts data
const initialJobAlerts: JobAlert[] = [
  {
    id: "1",
    name: "Frontend Developer Jobs",
    keywords: ["React", "JavaScript", "Frontend"],
    locations: ["Bangalore", "Remote"],
    jobTypes: ["Full-time", "Contract"],
    minSalary: 500000,
    frequency: "daily",
    notificationMethods: ["email", "push"],
    active: true,
    createdAt: "2023-10-15",
  },
  {
    id: "2",
    name: "Data Science Opportunities",
    keywords: ["Python", "Data Science", "Machine Learning"],
    locations: ["Mumbai", "Pune", "Remote"],
    jobTypes: ["Full-time"],
    minSalary: 800000,
    frequency: "weekly",
    notificationMethods: ["email"],
    active: true,
    createdAt: "2023-09-28",
  },
]

// Sample notification preview data
const sampleNotifications = [
  {
    id: "n1",
    title: "New Frontend Developer Job",
    company: "TechCorp",
    location: "Bangalore",
    salary: "₹6.5 LPA",
    postedAt: "2 hours ago",
    type: "Full-time",
    matchScore: 92,
  },
  {
    id: "n2",
    title: "React Developer",
    company: "InnoSoft",
    location: "Remote",
    salary: "₹8 LPA",
    postedAt: "Yesterday",
    type: "Contract",
    matchScore: 85,
  },
  {
    id: "n3",
    title: "Frontend Engineer",
    company: "WebSolutions",
    location: "Bangalore",
    salary: "₹7.2 LPA",
    postedAt: "3 days ago",
    type: "Full-time",
    matchScore: 78,
  },
]

export default function JobAlertsManager() {
  const [jobAlerts, setJobAlerts] = useState<JobAlert[]>(initialJobAlerts)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [currentAlert, setCurrentAlert] = useState<JobAlert | null>(null)
  const [activeTab, setActiveTab] = useState("my-alerts")

  // Form state for creating/editing alerts
  const [formData, setFormData] = useState<Omit<JobAlert, "id" | "createdAt">>({
    name: "",
    keywords: [],
    locations: [],
    jobTypes: [],
    minSalary: 300000,
    frequency: "daily",
    notificationMethods: ["email"],
    active: true,
  })

  // Handle form input changes
  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Handle keywords input (comma-separated)
  const handleKeywordsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.endsWith(",")) {
      const keyword = value.slice(0, -1).trim()
      if (keyword && !formData.keywords.includes(keyword)) {
        setFormData((prev) => ({
          ...prev,
          keywords: [...prev.keywords, keyword],
        }))
      }
      e.target.value = ""
    }
  }

  // Handle locations input (comma-separated)
  const handleLocationsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.endsWith(",")) {
      const location = value.slice(0, -1).trim()
      if (location && !formData.locations.includes(location)) {
        setFormData((prev) => ({
          ...prev,
          locations: [...prev.locations, location],
        }))
      }
      e.target.value = ""
    }
  }

  // Remove keyword from list
  const removeKeyword = (keyword: string) => {
    setFormData((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== keyword),
    }))
  }

  // Remove location from list
  const removeLocation = (location: string) => {
    setFormData((prev) => ({
      ...prev,
      locations: prev.locations.filter((l) => l !== location),
    }))
  }

  // Toggle job type selection
  const toggleJobType = (type: string) => {
    setFormData((prev) => {
      if (prev.jobTypes.includes(type)) {
        return {
          ...prev,
          jobTypes: prev.jobTypes.filter((t) => t !== type),
        }
      } else {
        return {
          ...prev,
          jobTypes: [...prev.jobTypes, type],
        }
      }
    })
  }

  // Toggle notification method
  const toggleNotificationMethod = (method: "email" | "push" | "sms") => {
    setFormData((prev) => {
      if (prev.notificationMethods.includes(method)) {
        return {
          ...prev,
          notificationMethods: prev.notificationMethods.filter((m) => m !== method),
        }
      } else {
        return {
          ...prev,
          notificationMethods: [...prev.notificationMethods, method],
        }
      }
    })
  }

  // Create new job alert
  const createJobAlert = () => {
    const newAlert: JobAlert = {
      ...formData,
      id: `alert-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setJobAlerts((prev) => [...prev, newAlert])
    resetForm()
    setIsCreateDialogOpen(false)
  }

  // Update existing job alert
  const updateJobAlert = () => {
    if (!currentAlert) return

    setJobAlerts((prev) =>
      prev.map((alert) =>
        alert.id === currentAlert.id
          ? {
              ...alert,
              ...formData,
            }
          : alert,
      ),
    )
    resetForm()
    setIsEditDialogOpen(false)
  }

  // Delete job alert
  const deleteJobAlert = () => {
    if (!currentAlert) return

    setJobAlerts((prev) => prev.filter((alert) => alert.id !== currentAlert.id))
    setCurrentAlert(null)
    setIsDeleteDialogOpen(false)
  }

  // Toggle alert active status
  const toggleAlertStatus = (alertId: string) => {
    setJobAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? {
              ...alert,
              active: !alert.active,
            }
          : alert,
      ),
    )
  }

  // Open edit dialog with alert data
  const openEditDialog = (alert: JobAlert) => {
    setCurrentAlert(alert)
    setFormData({
      name: alert.name,
      keywords: alert.keywords,
      locations: alert.locations,
      jobTypes: alert.jobTypes,
      minSalary: alert.minSalary,
      frequency: alert.frequency,
      notificationMethods: alert.notificationMethods,
      active: alert.active,
    })
    setIsEditDialogOpen(true)
  }

  // Reset form data
  const resetForm = () => {
    setFormData({
      name: "",
      keywords: [],
      locations: [],
      jobTypes: [],
      minSalary: 300000,
      frequency: "daily",
      notificationMethods: ["email"],
      active: true,
    })
    setCurrentAlert(null)
  }

  // Format salary for display
  const formatSalary = (salary: number) => {
    if (salary >= 100000) {
      return `₹${(salary / 100000).toFixed(1)} LPA`
    }
    return `₹${salary.toLocaleString()}`
  }

  return (
    <div className="space-y-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-gray-800">
          <TabsTrigger value="my-alerts" className="data-[state=active]:bg-gray-700">
            My Job Alerts
          </TabsTrigger>
          <TabsTrigger value="preview" className="data-[state=active]:bg-gray-700">
            Notification Preview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-alerts" className="mt-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Your Job Alerts</h2>
            <Button
              onClick={() => {
                resetForm()
                setIsCreateDialogOpen(true)
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create New Alert
            </Button>
          </div>

          {jobAlerts.length === 0 ? (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="h-16 w-16 rounded-full bg-gray-700 flex items-center justify-center mb-4">
                  <Bell className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No Job Alerts Yet</h3>
                <p className="text-gray-400 text-center max-w-md mb-6">
                  Create your first job alert to get notified when new opportunities that match your preferences become
                  available.
                </p>
                <Button
                  onClick={() => {
                    resetForm()
                    setIsCreateDialogOpen(true)
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Job Alert
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobAlerts.map((alert) => (
                <Card key={alert.id} className={`bg-gray-800 border-gray-700 overflow-hidden`}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-white flex items-center">
                          {alert.name}
                          {alert.active ? (
                            <Badge className="ml-2 bg-green-900 text-green-300 hover:bg-green-800">Active</Badge>
                          ) : (
                            <Badge className="ml-2 bg-gray-700 text-gray-300 hover:bg-gray-600">Paused</Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="text-gray-400">
                          Created on {new Date(alert.createdAt).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(alert)}
                          className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-700"
                        >
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setCurrentAlert(alert)
                            setIsDeleteDialogOpen(true)
                          }}
                          className="h-8 w-8 text-gray-400 hover:text-red-400 hover:bg-gray-700"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <div className="space-y-4">
                      {alert.keywords.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">Keywords</h4>
                          <div className="flex flex-wrap gap-2">
                            {alert.keywords.map((keyword, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="bg-gray-700 text-blue-300 border-gray-600"
                              >
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {alert.locations.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">Locations</h4>
                          <div className="flex flex-wrap gap-2">
                            {alert.locations.map((location, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="bg-gray-700 text-green-300 border-gray-600"
                              >
                                <MapPin className="h-3 w-3 mr-1" />
                                {location}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">Job Types</h4>
                          <div className="flex flex-wrap gap-2">
                            {alert.jobTypes.map((type, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="bg-gray-700 text-purple-300 border-gray-600"
                              >
                                <Briefcase className="h-3 w-3 mr-1" />
                                {type}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">Min. Salary</h4>
                          <div className="text-white font-medium flex items-center">
                            <DollarSign className="h-4 w-4 text-yellow-400 mr-1" />
                            {formatSalary(alert.minSalary)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">Frequency</h4>
                          <div className="text-white font-medium flex items-center">
                            <Clock className="h-4 w-4 text-blue-400 mr-1" />
                            {alert.frequency.charAt(0).toUpperCase() + alert.frequency.slice(1)}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-400 mb-1">Notifications</h4>
                          <div className="flex space-x-2">
                            {alert.notificationMethods.includes("email") && (
                              <Badge variant="outline" className="bg-gray-700 text-orange-300 border-gray-600">
                                <Mail className="h-3 w-3 mr-1" />
                                Email
                              </Badge>
                            )}
                            {alert.notificationMethods.includes("push") && (
                              <Badge variant="outline" className="bg-gray-700 text-blue-300 border-gray-600">
                                <BellRing className="h-3 w-3 mr-1" />
                                Push
                              </Badge>
                            )}
                            {alert.notificationMethods.includes("sms") && (
                              <Badge variant="outline" className="bg-gray-700 text-green-300 border-gray-600">
                                <MessageSquare className="h-3 w-3 mr-1" />
                                SMS
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <div className="w-full flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Switch
                          id={`alert-status-${alert.id}`}
                          checked={alert.active}
                          onCheckedChange={() => toggleAlertStatus(alert.id)}
                        />
                        <Label htmlFor={`alert-status-${alert.id}`} className="text-gray-300">
                          {alert.active ? "Active" : "Paused"}
                        </Label>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(alert)}
                        className="border-gray-600 text-gray-300 hover:bg-gray-700"
                      >
                        <Edit className="h-3.5 w-3.5 mr-1.5" />
                        Edit Alert
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="preview" className="mt-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-2">Notification Preview</h2>
            <p className="text-gray-400">
              This is how your job alerts will appear when new matching opportunities are found.
            </p>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Job Matches</CardTitle>
              <CardDescription className="text-gray-400">
                Based on your &quot;Frontend Developer Jobs&quot; alert
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sampleNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className="p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-gray-600 transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-white">{notification.title}</h3>
                      <div className="flex items-center text-gray-400 text-sm mt-1">
                        <Building className="h-3.5 w-3.5 mr-1" />
                        {notification.company} • <MapPin className="h-3.5 w-3.5 mx-1" /> {notification.location}
                      </div>
                    </div>
                    <Badge className="bg-blue-900 text-blue-200">{notification.matchScore}% Match</Badge>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center text-yellow-400">
                        <DollarSign className="h-3.5 w-3.5 mr-1" />
                        {notification.salary}
                      </div>
                      <div className="flex items-center text-purple-400">
                        <Briefcase className="h-3.5 w-3.5 mr-1" />
                        {notification.type}
                      </div>
                      <div className="flex items-center text-gray-400">
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        {notification.postedAt}
                      </div>
                    </div>
                    <Button size="sm" className="h-8 bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
                      View Job
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
            <CardFooter className="flex justify-center border-t border-gray-700 pt-4">
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                View All Matches
              </Button>
            </CardFooter>
          </Card>

          <div className="mt-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Email Notification Preview</CardTitle>
                <CardDescription className="text-gray-400">
                  Sample of email notifications you&apos;ll receive
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-white text-black p-6 rounded-lg">
                  <div className="border-b border-gray-200 pb-4 mb-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white mr-3">
                        <Bell className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Career Glimpse Job Alerts</h3>
                        <p className="text-gray-500 text-sm">New matches for &quot;Frontend Developer Jobs&quot;</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-gray-700 mb-4">
                      Hello Samarth,
                      <br />
                      <br />
                      We found <strong>3 new jobs</strong> that match your &quot;Frontend Developer Jobs&quot; alert.
                      Here are the top matches:
                    </p>

                    <div className="space-y-4">
                      {sampleNotifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="p-4 bg-gray-100 rounded-lg border border-gray-200 hover:border-gray-300 transition-all"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-gray-900">{notification.title}</h3>
                              <div className="flex items-center text-gray-600 text-sm mt-1">
                                <span className="font-medium">{notification.company}</span> •{" "}
                                <span>{notification.location}</span>
                              </div>
                            </div>
                            <div className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                              {notification.matchScore}% Match
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                              <div>{notification.salary}</div>
                              <div>{notification.type}</div>
                              <div>{notification.postedAt}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-center">
                    <a
                      href="#"
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                    >
                      View All Job Matches
                    </a>
                    <p className="mt-4 text-sm text-gray-500">
                      You&apos;re receiving this email because you set up a job alert on Career Glimpse.
                      <br />
                      <a href="#" className="text-blue-600 hover:underline">
                        Manage your notification preferences
                      </a>{" "}
                      or{" "}
                      <a href="#" className="text-blue-600 hover:underline">
                        unsubscribe
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Alert Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white">Create New Job Alert</DialogTitle>
            <DialogDescription className="text-gray-400">
              Set up notifications for new job opportunities that match your preferences.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-6 md:col-span-2">
              <div className="space-y-2">
                <Label htmlFor="alert-name" className="text-white">
                  Alert Name
                </Label>
                <Input
                  id="alert-name"
                  placeholder="E.g., Frontend Developer Jobs"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="keywords" className="text-white">
                  Keywords
                </Label>
                <div className="space-y-2">
                  <Input
                    id="keywords"
                    placeholder="Add keywords (comma to add)"
                    onChange={handleKeywordsChange}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  {formData.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.keywords.map((keyword, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-gray-700 text-blue-300 border-gray-600 flex items-center gap-1"
                        >
                          {keyword}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeKeyword(keyword)}
                            className="h-4 w-4 p-0 text-gray-400 hover:text-white hover:bg-transparent"
                          >
                            <X className="h-3 w-3" />
                            <span className="sr-only">Remove</span>
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  Add skills, job titles, or technologies you&apos;re interested in
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="locations" className="text-white">
                  Locations
                </Label>
                <div className="space-y-2">
                  <Input
                    id="locations"
                    placeholder="Add locations (comma to add)"
                    onChange={handleLocationsChange}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  {formData.locations.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.locations.map((location, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-gray-700 text-green-300 border-gray-600 flex items-center gap-1"
                        >
                          <MapPin className="h-3 w-3 mr-1" />
                          {location}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeLocation(location)}
                            className="h-4 w-4 p-0 text-gray-400 hover:text-white hover:bg-transparent"
                          >
                            <X className="h-3 w-3" />
                            <span className="sr-only">Remove</span>
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  Add cities, states, or &quot;Remote&quot; for work-from-home opportunities
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Job Types</Label>
                <div className="grid grid-cols-2 gap-2">
                  {["Full-time", "Part-time", "Contract", "Internship", "Freelance", "Remote"].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={`job-type-${type}`}
                        checked={formData.jobTypes.includes(type)}
                        onCheckedChange={() => toggleJobType(type)}
                        className="data-[state=checked]:bg-blue-600 border-gray-600"
                      />
                      <Label htmlFor={`job-type-${type}`} className="text-gray-300">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">Minimum Salary (₹ per annum)</Label>
                <div className="space-y-4">
                  <Slider
                    value={[formData.minSalary]}
                    min={100000}
                    max={5000000}
                    step={50000}
                    onValueChange={(value) => handleInputChange("minSalary", value[0])}
                    className="py-4"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">₹1 LPA</span>
                    <span className="text-white font-medium">{formatSalary(formData.minSalary)}</span>
                    <span className="text-gray-400 text-sm">₹50 LPA</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency" className="text-white">
                  Alert Frequency
                </Label>
                <Select value={formData.frequency} onValueChange={(value) => handleInputChange("frequency", value)}>
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700 text-white">
                    <SelectItem value="instant">Instant (As soon as posted)</SelectItem>
                    <SelectItem value="daily">Daily Digest</SelectItem>
                    <SelectItem value="weekly">Weekly Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Notification Methods</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <Label htmlFor="email-notifications" className="text-gray-300">
                        Email Notifications
                      </Label>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={formData.notificationMethods.includes("email")}
                      onCheckedChange={() => toggleNotificationMethod("email")}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BellRing className="h-4 w-4 text-gray-400" />
                      <Label htmlFor="push-notifications" className="text-gray-300">
                        Push Notifications
                      </Label>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={formData.notificationMethods.includes("push")}
                      onCheckedChange={() => toggleNotificationMethod("push")}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4 text-gray-400" />
                      <Label htmlFor="sms-notifications" className="text-gray-300">
                        SMS Notifications
                      </Label>
                    </div>
                    <Switch
                      id="sms-notifications"
                      checked={formData.notificationMethods.includes("sms")}
                      onCheckedChange={() => toggleNotificationMethod("sms")}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                resetForm()
                setIsCreateDialogOpen(false)
              }}
              className="border-gray-700 text-gray-300"
            >
              Cancel
            </Button>
            <Button onClick={createJobAlert} className="bg-blue-600 hover:bg-blue-700">
              Create Alert
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Alert Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white">Edit Job Alert</DialogTitle>
            <DialogDescription className="text-gray-400">
              Update your job alert preferences and notification settings.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-6 md:col-span-2">
              <div className="space-y-2">
                <Label htmlFor="edit-alert-name" className="text-white">
                  Alert Name
                </Label>
                <Input
                  id="edit-alert-name"
                  placeholder="E.g., Frontend Developer Jobs"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="edit-keywords" className="text-white">
                  Keywords
                </Label>
                <div className="space-y-2">
                  <Input
                    id="edit-keywords"
                    placeholder="Add keywords (comma to add)"
                    onChange={handleKeywordsChange}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  {formData.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.keywords.map((keyword, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-gray-700 text-blue-300 border-gray-600 flex items-center gap-1"
                        >
                          {keyword}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeKeyword(keyword)}
                            className="h-4 w-4 p-0 text-gray-400 hover:text-white hover:bg-transparent"
                          >
                            <X className="h-3 w-3" />
                            <span className="sr-only">Remove</span>
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-locations" className="text-white">
                  Locations
                </Label>
                <div className="space-y-2">
                  <Input
                    id="edit-locations"
                    placeholder="Add locations (comma to add)"
                    onChange={handleLocationsChange}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  {formData.locations.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.locations.map((location, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-gray-700 text-green-300 border-gray-600 flex items-center gap-1"
                        >
                          <MapPin className="h-3 w-3 mr-1" />
                          {location}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeLocation(location)}
                            className="h-4 w-4 p-0 text-gray-400 hover:text-white hover:bg-transparent"
                          >
                            <X className="h-3 w-3" />
                            <span className="sr-only">Remove</span>
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Job Types</Label>
                <div className="grid grid-cols-2 gap-2">
                  {["Full-time", "Part-time", "Contract", "Internship", "Freelance", "Remote"].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={`edit-job-type-${type}`}
                        checked={formData.jobTypes.includes(type)}
                        onCheckedChange={() => toggleJobType(type)}
                        className="data-[state=checked]:bg-blue-600 border-gray-600"
                      />
                      <Label htmlFor={`edit-job-type-${type}`} className="text-gray-300">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">Minimum Salary (₹ per annum)</Label>
                <div className="space-y-4">
                  <Slider
                    value={[formData.minSalary]}
                    min={100000}
                    max={5000000}
                    step={50000}
                    onValueChange={(value) => handleInputChange("minSalary", value[0])}
                    className="py-4"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">₹1 LPA</span>
                    <span className="text-white font-medium">{formatSalary(formData.minSalary)}</span>
                    <span className="text-gray-400 text-sm">₹50 LPA</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-frequency" className="text-white">
                  Alert Frequency
                </Label>
                <Select value={formData.frequency} onValueChange={(value) => handleInputChange("frequency", value)}>
                  <SelectTrigger id="edit-frequency" className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700 text-white">
                    <SelectItem value="instant">Instant (As soon as posted)</SelectItem>
                    <SelectItem value="daily">Daily Digest</SelectItem>
                    <SelectItem value="weekly">Weekly Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Notification Methods</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <Label htmlFor="edit-email-notifications" className="text-gray-300">
                        Email Notifications
                      </Label>
                    </div>
                    <Switch
                      id="edit-email-notifications"
                      checked={formData.notificationMethods.includes("email")}
                      onCheckedChange={() => toggleNotificationMethod("email")}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BellRing className="h-4 w-4 text-gray-400" />
                      <Label htmlFor="edit-push-notifications" className="text-gray-300">
                        Push Notifications
                      </Label>
                    </div>
                    <Switch
                      id="edit-push-notifications"
                      checked={formData.notificationMethods.includes("push")}
                      onCheckedChange={() => toggleNotificationMethod("push")}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4 text-gray-400" />
                      <Label htmlFor="edit-sms-notifications" className="text-gray-300">
                        SMS Notifications
                      </Label>
                    </div>
                    <Switch
                      id="edit-sms-notifications"
                      checked={formData.notificationMethods.includes("sms")}
                      onCheckedChange={() => toggleNotificationMethod("sms")}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                resetForm()
                setIsEditDialogOpen(false)
              }}
              className="border-gray-700 text-gray-300"
            >
              Cancel
            </Button>
            <Button onClick={updateJobAlert} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Alert Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white">Delete Job Alert</DialogTitle>
            <DialogDescription className="text-gray-400">
              Are you sure you want to delete this job alert? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {currentAlert && (
              <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                <h3 className="font-medium text-white">{currentAlert.name}</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentAlert.keywords.slice(0, 3).map((keyword, index) => (
                    <Badge key={index} variant="outline" className="bg-gray-700 text-blue-300 border-gray-600">
                      {keyword}
                    </Badge>
                  ))}
                  {currentAlert.keywords.length > 3 && (
                    <Badge variant="outline" className="bg-gray-700 text-gray-300 border-gray-600">
                      +{currentAlert.keywords.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              className="border-gray-700 text-gray-300"
            >
              Cancel
            </Button>
            <Button onClick={deleteJobAlert} variant="destructive" className="bg-red-600 hover:bg-red-700">
              Delete Alert
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
