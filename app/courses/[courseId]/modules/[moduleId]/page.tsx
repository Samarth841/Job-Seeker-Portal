"use client"

import { useParams } from "next/navigation"
import DashboardHeader from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, BookOpen, CheckCircle, Clock, FileText, Play, Video } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Sample course data - in a real app, this would come from a database
const courseData = {
  1: {
    id: 1,
    title: "Web Development Masterclass",
    description: "Learn modern web development with React, Next.js, and Node.js",
    image: "/webdev.jpg",
    progress: 65,
    modules: [
      {
        id: 1,
        title: "HTML5 & CSS3 Fundamentals",
        description: "Learn the basics of HTML5 and CSS3 to create modern web pages",
        completed: true,
        lessons: [
          { id: 1, title: "Introduction to HTML5", type: "video", duration: "15 min", completed: true },
          { id: 2, title: "Semantic HTML Elements", type: "video", duration: "20 min", completed: true },
          { id: 3, title: "CSS Selectors and Properties", type: "video", duration: "25 min", completed: true },
          { id: 4, title: "Responsive Design Basics", type: "video", duration: "30 min", completed: true },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 10, completed: true },
        ],
      },
      {
        id: 2,
        title: "JavaScript ES6+ Deep Dive",
        description: "Master modern JavaScript features and concepts",
        completed: true,
        lessons: [
          { id: 1, title: "JavaScript Fundamentals", type: "video", duration: "20 min", completed: true },
          { id: 2, title: "ES6 Features Overview", type: "video", duration: "25 min", completed: true },
          { id: 3, title: "Working with Arrays and Objects", type: "video", duration: "30 min", completed: true },
          { id: 4, title: "Asynchronous JavaScript", type: "video", duration: "35 min", completed: true },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: true },
        ],
      },
      {
        id: 3,
        title: "React Hooks & Context API",
        description: "Learn to build dynamic UIs with React's modern features",
        completed: true,
        lessons: [
          { id: 1, title: "Introduction to React", type: "video", duration: "20 min", completed: true },
          { id: 2, title: "Components and Props", type: "video", duration: "25 min", completed: true },
          { id: 3, title: "State and Lifecycle", type: "video", duration: "30 min", completed: true },
          { id: 4, title: "Hooks in Depth", type: "video", duration: "35 min", completed: true },
          { id: 5, title: "Context API for State Management", type: "video", duration: "40 min", completed: true },
          { id: 6, title: "Module Assessment", type: "quiz", questions: 20, completed: true },
        ],
      },
      {
        id: 4,
        title: "Next.js App Router",
        description: "Build server-rendered React applications with Next.js",
        completed: false,
        lessons: [
          { id: 1, title: "Introduction to Next.js", type: "video", duration: "25 min", completed: true },
          { id: 2, title: "App Router Fundamentals", type: "video", duration: "30 min", completed: true },
          { id: 3, title: "Server Components", type: "video", duration: "35 min", completed: false },
          { id: 4, title: "Data Fetching Strategies", type: "video", duration: "30 min", completed: false },
          { id: 5, title: "Routing and Navigation", type: "video", duration: "25 min", completed: false },
          { id: 6, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      {
        id: 5,
        title: "Node.js & Express Backend",
        description: "Create robust backend services with Node.js and Express",
        completed: false,
        lessons: [
          { id: 1, title: "Node.js Fundamentals", type: "video", duration: "25 min", completed: false },
          { id: 2, title: "Express.js Framework", type: "video", duration: "30 min", completed: false },
          { id: 3, title: "RESTful API Design", type: "video", duration: "35 min", completed: false },
          { id: 4, title: "Middleware and Error Handling", type: "video", duration: "30 min", completed: false },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      {
        id: 6,
        title: "Database Integration",
        description: "Connect your applications to databases for data persistence",
        completed: false,
        lessons: [
          { id: 1, title: "Database Concepts", type: "video", duration: "20 min", completed: false },
          { id: 2, title: "SQL vs NoSQL", type: "video", duration: "25 min", completed: false },
          { id: 3, title: "MongoDB Integration", type: "video", duration: "30 min", completed: false },
          { id: 4, title: "PostgreSQL Integration", type: "video", duration: "30 min", completed: false },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      {
        id: 7,
        title: "Authentication & Authorization",
        description: "Implement secure user authentication and authorization",
        completed: false,
        lessons: [
          { id: 1, title: "Authentication Concepts", type: "video", duration: "25 min", completed: false },
          { id: 2, title: "JWT Authentication", type: "video", duration: "30 min", completed: false },
          { id: 3, title: "OAuth Integration", type: "video", duration: "35 min", completed: false },
          { id: 4, title: "Role-Based Access Control", type: "video", duration: "30 min", completed: false },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      {
        id: 8,
        title: "Deployment & DevOps",
        description: "Deploy your applications to production with modern DevOps practices",
        completed: false,
        lessons: [
          { id: 1, title: "Deployment Strategies", type: "video", duration: "25 min", completed: false },
          { id: 2, title: "CI/CD Pipelines", type: "video", duration: "30 min", completed: false },
          { id: 3, title: "Docker Containerization", type: "video", duration: "35 min", completed: false },
          { id: 4, title: "Monitoring and Logging", type: "video", duration: "30 min", completed: false },
          { id: 5, title: "Final Project", type: "project", duration: "2 hours", completed: false },
        ],
      },
    ],
  },
  3: {
    id: 3,
    title: "UX/UI Design Fundamentals",
    description: "Learn to create beautiful, user-friendly interfaces that convert",
    image: "/UIUX.jpg",
    progress: 25,
    modules: [
      {
        id: 1,
        title: "Design Principles",
        description: "Learn the fundamental principles of effective design",
        completed: true,
        lessons: [
          { id: 1, title: "Introduction to UX/UI Design", type: "video", duration: "20 min", completed: true },
          { id: 2, title: "Visual Design Fundamentals", type: "video", duration: "25 min", completed: true },
          { id: 3, title: "Color Theory", type: "video", duration: "30 min", completed: true },
          { id: 4, title: "Typography Basics", type: "video", duration: "25 min", completed: true },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 10, completed: true },
        ],
      },
      {
        id: 2,
        title: "User Research Methods",
        description: "Learn how to understand user needs and behaviors",
        completed: true,
        lessons: [
          { id: 1, title: "User Research Fundamentals", type: "video", duration: "20 min", completed: true },
          { id: 2, title: "User Personas", type: "video", duration: "25 min", completed: true },
          { id: 3, title: "User Journey Mapping", type: "video", duration: "30 min", completed: true },
          { id: 4, title: "Conducting User Interviews", type: "video", duration: "35 min", completed: true },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: true },
        ],
      },
      {
        id: 3,
        title: "Wireframing & Prototyping",
        description: "Create low and high-fidelity prototypes of your designs",
        completed: false,
        lessons: [
          { id: 1, title: "Introduction to Wireframing", type: "video", duration: "20 min", completed: false },
          { id: 2, title: "Low-Fidelity Wireframes", type: "video", duration: "25 min", completed: false },
          { id: 3, title: "High-Fidelity Wireframes", type: "video", duration: "30 min", completed: false },
          { id: 4, title: "Interactive Prototyping", type: "video", duration: "35 min", completed: false },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      // More modules...
    ],
  },
  5: {
    id: 5,
    title: "Advanced JavaScript Patterns",
    description: "Master advanced JavaScript concepts, design patterns, and best practices",
    image: "/JS.jpg",
    progress: 42,
    modules: [
      {
        id: 1,
        title: "Object-Oriented JavaScript",
        description: "Learn OOP principles in JavaScript",
        completed: true,
        lessons: [
          { id: 1, title: "JavaScript Objects Deep Dive", type: "video", duration: "25 min", completed: true },
          { id: 2, title: "Prototypal Inheritance", type: "video", duration: "30 min", completed: true },
          { id: 3, title: "ES6 Classes", type: "video", duration: "25 min", completed: true },
          { id: 4, title: "Module Assessment", type: "quiz", questions: 15, completed: true },
        ],
      },
      {
        id: 2,
        title: "Functional Programming Concepts",
        description: "Explore functional programming paradigms in JavaScript",
        completed: true,
        lessons: [
          { id: 1, title: "Pure Functions", type: "video", duration: "20 min", completed: true },
          { id: 2, title: "Higher-Order Functions", type: "video", duration: "25 min", completed: true },
          { id: 3, title: "Immutability", type: "video", duration: "30 min", completed: true },
          { id: 4, title: "Composition", type: "video", duration: "25 min", completed: true },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: true },
        ],
      },
      {
        id: 3,
        title: "Asynchronous JavaScript Patterns",
        description: "Master advanced async patterns and techniques",
        completed: true,
        lessons: [
          { id: 1, title: "Callbacks and Promises", type: "video", duration: "25 min", completed: true },
          { id: 2, title: "Async/Await", type: "video", duration: "30 min", completed: true },
          { id: 3, title: "Generators", type: "video", duration: "25 min", completed: true },
          { id: 4, title: "Error Handling", type: "video", duration: "20 min", completed: true },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: true },
        ],
      },
      {
        id: 4,
        title: "Design Patterns in JavaScript",
        description: "Implement common design patterns in JavaScript",
        completed: false,
        lessons: [
          { id: 1, title: "Singleton Pattern", type: "video", duration: "20 min", completed: false },
          { id: 2, title: "Factory Pattern", type: "video", duration: "25 min", completed: false },
          { id: 3, title: "Observer Pattern", type: "video", duration: "30 min", completed: false },
          { id: 4, title: "Module Pattern", type: "video", duration: "25 min", completed: false },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      // More modules...
    ],
  },
  7: {
    id: 7,
    title: "Cloud Computing Fundamentals",
    description: "Learn essential cloud concepts, services, and deployment models",
    image: "/cloud.jpg",
    progress: 18,
    modules: [
      {
        id: 1,
        title: "Introduction to Cloud Computing",
        description: "Understand the basics of cloud computing",
        completed: true,
        lessons: [
          { id: 1, title: "Cloud Computing Concepts", type: "video", duration: "25 min", completed: true },
          { id: 2, title: "Cloud Service Models", type: "video", duration: "30 min", completed: true },
          { id: 3, title: "Cloud Deployment Models", type: "video", duration: "25 min", completed: true },
          { id: 4, title: "Module Assessment", type: "quiz", questions: 10, completed: true },
        ],
      },
      {
        id: 2,
        title: "Infrastructure as a Service (IaaS)",
        description: "Learn about cloud infrastructure services",
        completed: false,
        lessons: [
          { id: 1, title: "IaaS Fundamentals", type: "video", duration: "25 min", completed: false },
          { id: 2, title: "Virtual Machines", type: "video", duration: "30 min", completed: false },
          { id: 3, title: "Storage Solutions", type: "video", duration: "25 min", completed: false },
          { id: 4, title: "Networking in the Cloud", type: "video", duration: "30 min", completed: false },
          { id: 5, title: "Module Assessment", type: "quiz", questions: 15, completed: false },
        ],
      },
      // More modules...
    ],
  },
}

export default function CourseModulePage() {
  const params = useParams()
  const courseId = Number(params.courseId)
  const moduleId = Number(params.moduleId)

  // Get course and module data
  const course = courseData[courseId as keyof typeof courseData]
  const module = course?.modules.find((m) => m.id === moduleId)

  // If course or module not found, show error
  if (!course || !module) {
    return (
      <div className="min-h-screen bg-gray-950">
        <DashboardHeader />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Course or Module Not Found</h1>
            <p className="text-gray-400 mb-8">The course or module you're looking for doesn't exist.</p>
            <Link href="/my-courses">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to My Courses
              </Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  // Calculate module progress
  const totalLessons = module.lessons.length
  const completedLessons = module.lessons.filter((lesson) => lesson.completed).length
  const moduleProgress = Math.round((completedLessons / totalLessons) * 100)

  return (
    <div className="min-h-screen bg-gray-950">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/my-courses">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to My Courses
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-white">{course.title}</h1>
              <p className="text-gray-400">{course.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Module Navigation Sidebar */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Course Modules
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-4 border-b border-gray-800">
                    <div className="flex justify-between text-sm mb-1 text-gray-400">
                      <span>Course Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <div className="p-4 space-y-2">
                    {course.modules.map((m) => (
                      <Link
                        key={m.id}
                        href={`/courses/${course.id}/modules/${m.id}`}
                        className={`block p-3 rounded-lg transition-colors ${
                          m.id === moduleId ? "bg-blue-900/30 border border-blue-800" : "hover:bg-gray-800"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-6 w-6 rounded-full flex items-center justify-center ${
                              m.completed ? "bg-green-900/30 text-green-400" : "bg-blue-900/30 text-blue-400"
                            }`}
                          >
                            {m.completed ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{m.title}</p>
                            <p className="text-xs text-gray-400">{m.completed ? "Completed" : "In Progress"}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Module Content */}
            <div className="lg:col-span-3">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full flex items-center justify-center bg-white/20">
                        {module.completed ? (
                          <CheckCircle className="h-4 w-4 text-white" />
                        ) : (
                          <Clock className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span>
                        Module {moduleId}: {module.title}
                      </span>
                    </CardTitle>
                    <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                      {module.completed ? "Completed" : "In Progress"}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <div className="mb-6">
                    <p className="text-gray-300 mb-4">{module.description}</p>
                    <div className="flex justify-between text-sm mb-1 text-gray-400">
                      <span>Module Progress</span>
                      <span>{moduleProgress}%</span>
                    </div>
                    <Progress value={moduleProgress} className="h-2" />
                  </div>

                  <Tabs defaultValue="lessons">
                    <TabsList className="bg-gray-800">
                      <TabsTrigger value="lessons" className="data-[state=active]:bg-gray-700">
                        Lessons
                      </TabsTrigger>
                      <TabsTrigger value="resources" className="data-[state=active]:bg-gray-700">
                        Resources
                      </TabsTrigger>
                      <TabsTrigger value="discussion" className="data-[state=active]:bg-gray-700">
                        Discussion
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="lessons" className="mt-6">
                      <div className="space-y-4">
                        {module.lessons.map((lesson, index) => (
                          <Card
                            key={lesson.id}
                            className={`bg-gray-800 border-gray-700 hover:border-blue-600 transition-colors ${
                              lesson.completed ? "opacity-80" : ""
                            }`}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-700">
                                    {lesson.type === "video" && <Video className="h-5 w-5 text-blue-400" />}
                                    {lesson.type === "quiz" && <FileText className="h-5 w-5 text-amber-400" />}
                                    {lesson.type === "project" && <BookOpen className="h-5 w-5 text-green-400" />}
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-white">
                                      {index + 1}. {lesson.title}
                                    </h3>
                                    <p className="text-sm text-gray-400">
                                      {lesson.type === "video" && `Video • ${lesson.duration}`}
                                      {lesson.type === "quiz" && `Quiz • ${lesson.questions} questions`}
                                      {lesson.type === "project" && `Project • ${lesson.duration}`}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  {lesson.completed ? (
                                    <Badge className="bg-green-900/30 text-green-400 border-green-800">
                                      <CheckCircle className="h-3 w-3 mr-1" />
                                      Completed
                                    </Badge>
                                  ) : (
                                    <Button className="bg-blue-600 hover:bg-blue-700">
                                      {lesson.type === "video" ? (
                                        <>
                                          <Play className="h-3 w-3 mr-1" />
                                          Start Lesson
                                        </>
                                      ) : lesson.type === "quiz" ? (
                                        "Take Quiz"
                                      ) : (
                                        "Start Project"
                                      )}
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="resources" className="mt-6">
                      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                        <h3 className="text-lg font-semibold text-white mb-4">Module Resources</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg border border-gray-700">
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-blue-400" />
                              <span className="text-gray-300">Module {moduleId} Slides</span>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-700 text-blue-400 hover:bg-gray-800"
                            >
                              Download
                            </Button>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg border border-gray-700">
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-green-400" />
                              <span className="text-gray-300">Practice Exercises</span>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-700 text-blue-400 hover:bg-gray-800"
                            >
                              Download
                            </Button>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg border border-gray-700">
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-amber-400" />
                              <span className="text-gray-300">Additional Reading</span>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-700 text-blue-400 hover:bg-gray-800"
                            >
                              View
                            </Button>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="discussion" className="mt-6">
                      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                        <h3 className="text-lg font-semibold text-white mb-4">Module Discussion</h3>
                        <p className="text-gray-300 mb-4">
                          Connect with other students and ask questions about this module.
                        </p>

                        <div className="space-y-4">
                          <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                            <div className="flex items-start gap-3">
                              <div className="h-10 w-10 rounded-full bg-blue-900/30 flex-shrink-0 overflow-hidden">
                                <Image
                                  src="/placeholder.svg?height=40&width=40"
                                  alt="User Avatar"
                                  width={40}
                                  height={40}
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-medium text-white">Alex Johnson</h4>
                                  <span className="text-xs text-gray-400">2 days ago</span>
                                </div>
                                <p className="text-gray-300 mt-1">
                                  Can someone explain the difference between props and state in React? I'm having
                                  trouble understanding when to use each.
                                </p>
                                <div className="mt-2 flex gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-7 px-2 border-gray-700 text-gray-400 hover:bg-gray-800"
                                  >
                                    Reply
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-7 px-2 border-gray-700 text-gray-400 hover:bg-gray-800"
                                  >
                                    Like
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                            <div className="flex items-start gap-3">
                              <div className="h-10 w-10 rounded-full bg-blue-900/30 flex-shrink-0 overflow-hidden">
                                <Image
                                  src="/placeholder.svg?height=40&width=40"
                                  alt="User Avatar"
                                  width={40}
                                  height={40}
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-medium text-white">Maria Garcia</h4>
                                  <span className="text-xs text-gray-400">5 days ago</span>
                                </div>
                                <p className="text-gray-300 mt-1">
                                  I found a great resource that explains server components in Next.js. Here's the link
                                  if anyone is interested!
                                </p>
                                <div className="mt-2 flex gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-7 px-2 border-gray-700 text-gray-400 hover:bg-gray-800"
                                  >
                                    Reply
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-7 px-2 border-gray-700 text-gray-400 hover:bg-gray-800"
                                  >
                                    Like
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4">
                            <textarea
                              className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                              placeholder="Add your comment..."
                              rows={3}
                            ></textarea>
                            <div className="mt-2 flex justify-end">
                              <Button className="bg-blue-600 hover:bg-blue-700">Post Comment</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
