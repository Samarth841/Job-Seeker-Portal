"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useRouter } from "next/navigation"
import { generateCertificatePDF, shareCertificate } from "@/utils/certificate-utils"
import {
  CheckCircle,
  Clock,
  BookOpen,
  Award,
  Play,
  Calendar,
  BarChart,
  FileText,
  Video,
  Code,
  Download,
  Linkedin,
  Twitter,
  Facebook,
  Mail,
  Link,
  Share2,
} from "lucide-react"

// Sample data for enrolled courses
const enrolledCourses = [
  {
    id: 1,
    title: "Web Development Masterclass",
    description: "Learn modern web development with React, Next.js, and Node.js",
    image: "/webdev.jpg",
    progress: 65,
    lastAccessed: "2 days ago",
    nextModule: "Authentication & Authorization",
    completedModules: 5,
    totalModules: 8,
    certificate: false,
  },
  {
    id: 3,
    title: "UX/UI Design Fundamentals",
    description: "Learn to create beautiful, user-friendly interfaces that convert",
    image: "/UIUX.jpg",
    progress: 25,
    lastAccessed: "1 week ago",
    nextModule: "Wireframing & Prototyping",
    completedModules: 2,
    totalModules: 8,
    certificate: false,
  },
  {
    id: 5,
    title: "Advanced JavaScript Patterns",
    description: "Master advanced JavaScript concepts, design patterns, and best practices",
    image: "/JS.jpg",
    progress: 42,
    lastAccessed: "3 days ago",
    nextModule: "Functional Programming Concepts",
    completedModules: 3,
    totalModules: 7,
    certificate: false,
  },
  {
    id: 7,
    title: "Cloud Computing Fundamentals",
    description: "Learn essential cloud concepts, services, and deployment models",
    image: "/cloud.jpg",
    progress: 18,
    lastAccessed: "5 days ago",
    nextModule: "Infrastructure as a Service (IaaS)",
    completedModules: 1,
    totalModules: 6,
    certificate: false,
  },
]

// Sample data for completed courses
const completedCourses = [
  {
    id: 2,
    title: "Data Science Essentials",
    description: "Master data analysis, visualization, and machine learning fundamentals",
    image: "/Data.jpg",
    completedDate: "March 15, 2023",
    grade: "A",
    certificate: true,
    instructor: "Dr. Sarah Johnson",
    duration: "12 weeks",
    modules: [
      {
        title: "Introduction to Python",
        materials: [
          { title: "Python Fundamentals", type: "pdf", size: "3.5 MB" },
          { title: "Python for Data Science", type: "video", duration: "50 min" },
          { title: "Python Programming Exercises", type: "exercise", questions: 18 },
        ],
      },
      {
        title: "Data Manipulation with Pandas",
        materials: [
          { title: "Introduction to Pandas", type: "pdf", size: "3.8 MB" },
          { title: "Data Cleaning and Preprocessing", type: "pdf", size: "4.5 MB" },
          { title: "Data Analysis with Pandas", type: "video", duration: "55 min" },
        ],
      },
      {
        title: "Data Visualization",
        materials: [
          { title: "Data Visualization Principles", type: "pdf", size: "3.2 MB" },
          { title: "Plotting with Matplotlib", type: "pdf", size: "4.1 MB" },
          { title: "Advanced Visualization with Seaborn", type: "video", duration: "48 min" },
        ],
      },
      {
        title: "Machine Learning Basics",
        materials: [
          { title: "Introduction to Machine Learning", type: "pdf", size: "5.2 MB" },
          { title: "Supervised Learning Algorithms", type: "video", duration: "62 min" },
          { title: "Model Evaluation Techniques", type: "pdf", size: "3.9 MB" },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Digital Marketing Strategy",
    description: "Develop comprehensive digital marketing skills for the modern web",
    image: "/Marketing.jpg",
    completedDate: "January 10, 2023",
    grade: "B+",
    certificate: true,
    instructor: "Mark Williams",
    duration: "8 weeks",
    modules: [
      {
        title: "Digital Marketing Fundamentals",
        materials: [
          { title: "Introduction to Digital Marketing", type: "pdf", size: "2.8 MB" },
          { title: "Building a Marketing Strategy", type: "video", duration: "45 min" },
          { title: "Market Research Techniques", type: "pdf", size: "3.2 MB" },
        ],
      },
      {
        title: "Social Media Marketing",
        materials: [
          { title: "Social Media Platforms Overview", type: "pdf", size: "4.0 MB" },
          { title: "Content Creation for Social Media", type: "video", duration: "58 min" },
          { title: "Social Media Analytics", type: "pdf", size: "3.5 MB" },
        ],
      },
      {
        title: "Search Engine Optimization",
        materials: [
          { title: "SEO Fundamentals", type: "pdf", size: "3.7 MB" },
          { title: "On-Page and Off-Page SEO", type: "video", duration: "52 min" },
          { title: "SEO Tools and Analytics", type: "pdf", size: "2.9 MB" },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Full-Stack Web Development",
    description: "Comprehensive course covering both frontend and backend development",
    image: "/fullstack.jpeg",
    completedDate: "April 22, 2023",
    grade: "A-",
    certificate: true,
    instructor: "David Chen",
    duration: "16 weeks",
    modules: [
      {
        title: "Frontend Development",
        materials: [
          { title: "HTML5 and CSS3 Advanced", type: "pdf", size: "4.2 MB" },
          { title: "JavaScript and DOM Manipulation", type: "video", duration: "65 min" },
          { title: "Frontend Frameworks Overview", type: "pdf", size: "3.8 MB" },
        ],
      },
      {
        title: "Backend Development",
        materials: [
          { title: "Server-Side Programming", type: "pdf", size: "5.1 MB" },
          { title: "RESTful API Design", type: "video", duration: "58 min" },
          { title: "Database Integration", type: "pdf", size: "4.3 MB" },
        ],
      },
      {
        title: "Deployment and DevOps",
        materials: [
          { title: "Continuous Integration", type: "pdf", size: "3.5 MB" },
          { title: "Cloud Deployment", type: "video", duration: "62 min" },
          { title: "Performance Optimization", type: "pdf", size: "3.9 MB" },
        ],
      },
    ],
  },
  {
    id: 8,
    title: "Mobile App Development with React Native",
    description: "Build cross-platform mobile applications using React Native",
    image: "/mobile.jpeg",
    completedDate: "June 15, 2023",
    grade: "A+",
    certificate: true,
    instructor: "Emily Rodriguez",
    duration: "10 weeks",
    modules: [
      {
        title: "React Native Fundamentals",
        materials: [
          { title: "Introduction to React Native", type: "pdf", size: "3.6 MB" },
          { title: "Components and Props", type: "video", duration: "48 min" },
          { title: "State Management", type: "pdf", size: "3.2 MB" },
        ],
      },
      {
        title: "Native Device Features",
        materials: [
          { title: "Camera and Media Access", type: "pdf", size: "4.0 MB" },
          { title: "Geolocation and Maps", type: "video", duration: "52 min" },
          { title: "Push Notifications", type: "pdf", size: "3.3 MB" },
        ],
      },
      {
        title: "App Deployment",
        materials: [
          { title: "iOS App Store Submission", type: "pdf", size: "3.8 MB" },
          { title: "Google Play Store Publishing", type: "video", duration: "45 min" },
          { title: "App Performance Optimization", type: "pdf", size: "3.5 MB" },
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Cybersecurity Fundamentals",
    description: "Learn essential cybersecurity concepts, threats, and protection strategies",
    image: "/cyber.jpg",
    completedDate: "May 5, 2023",
    grade: "A",
    certificate: true,
    instructor: "Michael Thompson",
    duration: "8 weeks",
    modules: [
      {
        title: "Security Fundamentals",
        materials: [
          { title: "Introduction to Cybersecurity", type: "pdf", size: "3.2 MB" },
          { title: "Common Security Threats", type: "video", duration: "55 min" },
          { title: "Security Principles", type: "pdf", size: "3.5 MB" },
        ],
      },
      {
        title: "Network Security",
        materials: [
          { title: "Network Protocols and Vulnerabilities", type: "pdf", size: "4.2 MB" },
          { title: "Firewall Configuration", type: "video", duration: "50 min" },
          { title: "Intrusion Detection Systems", type: "pdf", size: "3.8 MB" },
        ],
      },
      {
        title: "Application Security",
        materials: [
          { title: "Secure Coding Practices", type: "pdf", size: "3.6 MB" },
          { title: "Web Application Security", type: "video", duration: "58 min" },
          { title: "Security Testing", type: "pdf", size: "3.4 MB" },
        ],
      },
    ],
  },
]

export default function MyCoursesList() {
  const [activeTab, setActiveTab] = useState("in-progress")
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false)
  const [certificateDialogOpen, setCertificateDialogOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<any>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const certificateRef = useRef<HTMLDivElement>(null)

  const router = useRouter()

  const handleReviewMaterials = (course: any) => {
    setSelectedCourse(course)
    setReviewDialogOpen(true)
  }

  const handleViewCertificate = (course: any) => {
    setSelectedCourse(course)
    setCertificateDialogOpen(true)
  }

  const handleDownloadCertificate = async () => {
    if (!selectedCourse) return

    setIsDownloading(true)
    try {
      await generateCertificatePDF("certificate-container", `${selectedCourse.title.replace(/\s+/g, "_")}_Certificate`)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleShareCertificate = (platform: string) => {
    if (!selectedCourse) return
    shareCertificate(platform, selectedCourse.title, "Samarth Kamat")
  }

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-5 w-5 text-red-500" />
      case "video":
        return <Video className="h-5 w-5 text-purple-500" />
      case "exercise":
        return <BookOpen className="h-5 w-5 text-amber-500" />
      case "project":
        return <Code className="h-5 w-5 text-green-500" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const handleDownloadMaterial = (material: any) => {
    // Create a simulated download for demo purposes
    const element = document.createElement("a")

    // Create a fake URL - in a real app, this would be the actual file URL
    let fileExtension = ""
    if (material.type === "pdf") fileExtension = ".pdf"
    if (material.type === "video") fileExtension = ".mp4"
    if (material.type === "exercise") fileExtension = ".zip"

    const fileName = material.title.replace(/\s+/g, "_").toLowerCase() + fileExtension

    // For demo purposes, we're creating a small blob
    // In a real app, this would be the actual file content
    const blob = new Blob(["Demo content for " + material.title], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)

    element.href = url
    element.download = fileName
    document.body.appendChild(element)
    element.click()

    // Clean up
    window.URL.revokeObjectURL(url)
    document.body.removeChild(element)

    // Show a toast or notification that download has started
    alert(`Downloading ${material.title}...`)
  }

  const handleDownloadAllMaterials = (course: any) => {
    // In a real app, this might create a zip file of all materials
    // For demo purposes, we'll just download the first material from each module

    course.modules.forEach((module: any) => {
      if (module.materials && module.materials.length > 0) {
        // Delay each download slightly to avoid browser blocking multiple downloads
        setTimeout(() => {
          handleDownloadMaterial(module.materials[0])
        }, 500)
      }
    })

    // Show a toast or notification that downloads have started
    alert(`Downloading all materials from ${course.title}...`)
  }

  return (
    <>
      <Tabs defaultValue="in-progress" className="w-full" onValueChange={setActiveTab}>
        <div className="flex justify-between items-center mb-6">
          <TabsList className="bg-gray-800">
            <TabsTrigger value="in-progress" className="data-[state=active]:bg-blue-600">
              In Progress ({enrolledCourses.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-green-600">
              Completed ({completedCourses.length})
            </TabsTrigger>
          </TabsList>

          <div className="text-gray-400 text-sm">
            {activeTab === "in-progress" ? (
              <div className="flex items-center gap-2">
                <BarChart className="h-4 w-4 text-blue-400" />
                <span>Overall progress: 45%</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-green-400" />
                <span>Certificates earned: {completedCourses.filter((c) => c.certificate).length}</span>
              </div>
            )}
          </div>
        </div>

        <TabsContent value="in-progress" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {enrolledCourses.map((course) => (
              <Card key={course.id} className="bg-gray-900 border-gray-800 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3 relative">
                    <Image
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      width={400}
                      height={200}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent md:bg-gradient-to-l"></div>
                  </div>
                  <div className="md:w-2/3 p-6">
                    <CardHeader className="p-0 pb-3">
                      <CardTitle className="text-xl text-white">{course.title}</CardTitle>
                      <CardDescription className="text-gray-400">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-blue-400">{course.progress}%</span>
                        </div>
                        <Progress
                          value={course.progress}
                          className="h-2 bg-gray-800"
                          indicatorClassName="bg-blue-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-start gap-2">
                          <Clock className="h-4 w-4 text-gray-500 mt-0.5" />
                          <div>
                            <p className="text-gray-400">Last accessed</p>
                            <p className="text-white">{course.lastAccessed}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <BookOpen className="h-4 w-4 text-gray-500 mt-0.5" />
                          <div>
                            <p className="text-gray-400">Modules completed</p>
                            <p className="text-white">
                              {course.completedModules} of {course.totalModules}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-800 p-3 rounded-lg">
                        <p className="text-sm text-gray-400 mb-1">Next up:</p>
                        <div className="flex justify-between items-center">
                          <p className="text-white font-medium">{course.nextModule}</p>
                          <Button
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700"
                            onClick={() => {
                              // Navigate to the course content page
                              router.push(`/courses/${course.id}/modules/${course.completedModules + 1}`)
                            }}
                          >
                            <Play className="h-3 w-3 mr-1" />
                            Continue
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {completedCourses.map((course) => (
              <Card key={course.id} className="bg-gray-900 border-gray-800 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3 relative">
                    <Image
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      width={400}
                      height={200}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent md:bg-gradient-to-l"></div>
                    {course.certificate && <Badge className="absolute top-2 right-2 bg-green-600">Certificate</Badge>}
                  </div>
                  <div className="md:w-2/3 p-6">
                    <CardHeader className="p-0 pb-3">
                      <CardTitle className="text-xl text-white">{course.title}</CardTitle>
                      <CardDescription className="text-gray-400">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4">
                      <div className="flex items-center justify-center bg-green-900/20 p-3 rounded-lg border border-green-900/30 mb-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span className="text-green-400 font-medium">Course Completed</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-4 w-4 text-gray-500 mt-0.5" />
                          <div>
                            <p className="text-gray-400">Completed on</p>
                            <p className="text-white">{course.completedDate}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Award className="h-4 w-4 text-gray-500 mt-0.5" />
                          <div>
                            <p className="text-gray-400">Final Grade</p>
                            <p className="text-white">{course.grade}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <Button
                          variant="outline"
                          className="border-gray-700 text-gray-300 hover:bg-gray-800"
                          onClick={() => handleReviewMaterials(course)}
                        >
                          <BookOpen className="h-4 w-4 mr-2" />
                          Review Materials
                        </Button>
                        {course.certificate && (
                          <Button
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleViewCertificate(course)}
                          >
                            <Award className="h-4 w-4 mr-2" />
                            View Certificate
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Review Materials Dialog */}
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="max-w-4xl bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">
              Course Materials: {selectedCourse?.title}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Review all materials from your completed course
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Completed on</p>
                  <p className="text-white">{selectedCourse?.completedDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Award className="h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Final Grade</p>
                  <p className="text-white">{selectedCourse?.grade}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Course Duration</p>
                  <p className="text-white">{selectedCourse?.duration}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <BookOpen className="h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Instructor</p>
                  <p className="text-white">{selectedCourse?.instructor}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-4">
              <h3 className="text-lg font-semibold mb-4">Course Content</h3>

              <Accordion type="multiple" className="w-full">
                {selectedCourse?.modules.map((module: any, index: number) => (
                  <AccordionItem key={index} value={`module-${index}`} className="border-b border-gray-800">
                    <AccordionTrigger className="hover:no-underline py-4 text-white">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400">
                          <CheckCircle className="h-4 w-4" />
                        </div>
                        <span>{module.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-2">
                      <div className="space-y-2 pl-8">
                        {module.materials.map((material: any, mIndex: number) => (
                          <div
                            key={mIndex}
                            className="flex items-center justify-between p-3 rounded-md bg-gray-800 hover:bg-gray-750"
                          >
                            <div className="flex items-center gap-3">
                              {getMaterialIcon(material.type)}
                              <div>
                                <p className="text-white font-medium">{material.title}</p>
                                <p className="text-xs text-gray-400">
                                  {material.type === "pdf" && `PDF • ${material.size}`}
                                  {material.type === "video" && `Video • ${material.duration}`}
                                  {material.type === "exercise" && `Exercise • ${material.questions} questions`}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                                onClick={() => handleDownloadMaterial(material)}
                              >
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                              >
                                {material.type === "pdf" && <FileText className="h-4 w-4 mr-1" />}
                                {material.type === "video" && <Play className="h-4 w-4 mr-1" />}
                                {material.type === "exercise" && <BookOpen className="h-4 w-4 mr-1" />}
                                {material.type === "pdf" ? "View" : material.type === "video" ? "Watch" : "Start"}
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="flex justify-between pt-4 border-t border-gray-800">
              <Button
                variant="outline"
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
                onClick={() => handleDownloadAllMaterials(selectedCourse)}
              >
                <Download className="h-4 w-4 mr-2" />
                Download All Materials
              </Button>
              {selectedCourse?.certificate && (
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => {
                    setReviewDialogOpen(false)
                    setCertificateDialogOpen(true)
                  }}
                >
                  <Award className="h-4 w-4 mr-2" />
                  View Certificate
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Certificate Dialog */}
      <Dialog open={certificateDialogOpen} onOpenChange={setCertificateDialogOpen}>
        <DialogContent className="max-w-4xl bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">Certificate of Completion</DialogTitle>
            <DialogDescription className="text-gray-400">{selectedCourse?.title}</DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex flex-col items-center">
            <div className="relative w-full max-w-3xl mx-auto">
              {/* Certificate Container - This div will be captured for PDF generation */}
              <div
                id="certificate-container"
                ref={certificateRef}
                className="bg-gradient-to-r from-blue-900 to-purple-900 p-8 rounded-lg border-8 border-gray-800"
              >
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20 text-center">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-white mb-1">Certificate of Completion</h2>
                    <p className="text-blue-200">This certifies that</p>
                  </div>

                  <h1 className="text-3xl font-serif font-bold text-white my-4">Samarth Kamat</h1>

                  <p className="text-blue-200 mb-4">has successfully completed the course</p>

                  <h2 className="text-2xl font-bold text-white mb-6">{selectedCourse?.title}</h2>

                  <div className="flex justify-center gap-12 mb-6">
                    <div className="text-center">
                      <p className="text-blue-200 text-sm">Date</p>
                      <p className="text-white font-medium">{selectedCourse?.completedDate}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-blue-200 text-sm">Grade</p>
                      <p className="text-white font-medium">{selectedCourse?.grade}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-end mt-8">
                    <div className="text-center">
                      <div className="h-px w-40 bg-white/40 mb-2"></div>
                      <p className="text-blue-200 text-sm">{selectedCourse?.instructor}</p>
                      <p className="text-white text-xs">Instructor</p>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="h-20 w-20 rounded-full bg-blue-800/50 border border-white/20 flex items-center justify-center mb-2">
                        <Award className="h-10 w-10 text-blue-200" />
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="h-px w-40 bg-white/40 mb-2"></div>
                      <p className="text-blue-200 text-sm">Job Seeker Academy</p>
                      <p className="text-white text-xs">Institution</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <Button
                variant="outline"
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
                onClick={handleDownloadCertificate}
                disabled={isDownloading}
              >
                <Download className="h-4 w-4 mr-2" />
                {isDownloading ? "Generating PDF..." : "Download Certificate"}
              </Button>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Certificate
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 bg-gray-900 border-gray-800 p-3">
                  <div className="space-y-2">
                    <h3 className="font-medium text-white mb-2">Share on</h3>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-white hover:bg-gray-800"
                      onClick={() => handleShareCertificate("linkedin")}
                    >
                      <Linkedin className="h-4 w-4 mr-2 text-blue-500" />
                      LinkedIn
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-white hover:bg-gray-800"
                      onClick={() => handleShareCertificate("twitter")}
                    >
                      <Twitter className="h-4 w-4 mr-2 text-blue-400" />
                      Twitter
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-white hover:bg-gray-800"
                      onClick={() => handleShareCertificate("facebook")}
                    >
                      <Facebook className="h-4 w-4 mr-2 text-blue-600" />
                      Facebook
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-white hover:bg-gray-800"
                      onClick={() => handleShareCertificate("email")}
                    >
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      Email
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-white hover:bg-gray-800"
                      onClick={() => handleShareCertificate("copy")}
                    >
                      <Link className="h-4 w-4 mr-2 text-gray-400" />
                      Copy Link
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
