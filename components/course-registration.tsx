"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Star, Users, BookOpen, Award } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "Web Development Masterclass",
    description: "Learn modern web development with React, Next.js, and Node.js",
    image: "/webdev.jpg",
    level: "Intermediate",
    duration: "12 weeks",
    students: 1245,
    rating: 4.8,
    price: "$99.99",
    popular: true,
    modules: [
      "HTML5 & CSS3 Fundamentals",
      "JavaScript ES6+ Deep Dive",
      "React Hooks & Context API",
      "Next.js App Router",
      "Node.js & Express Backend",
      "Database Integration",
      "Authentication & Authorization",
      "Deployment & DevOps",
    ],
  },
  {
    id: 2,
    title: "Data Science Essentials",
    description: "Master data analysis, visualization, and machine learning fundamentals",
    image: "/Data.jpg",
    level: "Beginner",
    duration: "10 weeks",
    students: 987,
    rating: 4.6,
    price: "$89.99",
    popular: false,
    modules: [
      "Introduction to Python",
      "Data Manipulation with Pandas",
      "Data Visualization",
      "Statistical Analysis",
      "Machine Learning Basics",
      "Supervised Learning",
      "Unsupervised Learning",
      "Final Project",
    ],
  },
  {
    id: 3,
    title: "UX/UI Design Fundamentals",
    description: "Learn to create beautiful, user-friendly interfaces that convert",
    image: "/UIUX.jpg",
    level: "Beginner",
    duration: "8 weeks",
    students: 756,
    rating: 4.7,
    price: "$79.99",
    popular: true,
    modules: [
      "Design Principles",
      "User Research Methods",
      "Wireframing & Prototyping",
      "Visual Design Fundamentals",
      "Interaction Design",
      "Usability Testing",
      "Design Systems",
      "Portfolio Development",
    ],
  },
  {
    id: 4,
    title: "Digital Marketing Strategy",
    description: "Develop comprehensive digital marketing skills for the modern web",
    image: "/Marketing.jpg",
    level: "Intermediate",
    duration: "6 weeks",
    students: 543,
    rating: 4.5,
    price: "$69.99",
    popular: false,
    modules: [
      "Marketing Fundamentals",
      "SEO & Content Marketing",
      "Social Media Marketing",
      "Email Marketing",
      "PPC & Paid Advertising",
      "Analytics & Reporting",
      "Conversion Optimization",
      "Marketing Automation",
    ],
  },
]

export default function CourseRegistration() {
  const router = useRouter()
  const [selectedCourse, setSelectedCourse] = useState<(typeof courses)[0] | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)

  const handleRegisterCourse = () => {
    setIsRegistering(true)

    // Simulate registration process
    setTimeout(() => {
      setIsRegistering(false)
      setIsDialogOpen(false)

      // Redirect to AI assistant page after successful registration
      router.push("/ai-assistant")
    }, 1500)
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((course) => (
          <Card
            key={course.id}
            className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group bg-gray-900 border-gray-800"
          >
            <div className="relative">
              <Image
                src={course.image || "/placeholder.svg"}
                alt={course.title}
                width={400}
                height={200}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {course.popular && (
                <Badge className="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-pink-500">Popular</Badge>
              )}
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl group-hover:text-blue-400 transition-colors text-white">
                {course.title}
              </CardTitle>
              <CardDescription className="line-clamp-2 h-10 text-gray-400">{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline" className="flex items-center gap-1 text-xs border-gray-700 text-gray-300">
                  <Clock className="h-3 w-3" /> {course.duration}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1 text-xs border-gray-700 text-gray-300">
                  <Users className="h-3 w-3" /> {course.students} students
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1 text-xs border-gray-700 text-gray-300">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {course.rating}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-blue-400">{course.price}</span>
                <Badge className="bg-blue-900 text-blue-200 hover:bg-blue-800">{course.level}</Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900"
                onClick={() => {
                  setSelectedCourse(course)
                  setIsDialogOpen(true)
                }}
              >
                Register Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Course Registration Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl bg-gray-900 border-gray-800 text-white">
          {selectedCourse && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-white">{selectedCourse.title}</DialogTitle>
                <DialogDescription className="text-gray-400">
                  Complete your registration to access course materials and AI assistance
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <Image
                    src={selectedCourse.image || "/placeholder.svg"}
                    alt={selectedCourse.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover rounded-lg"
                  />

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span>
                        <strong>Duration:</strong> {selectedCourse.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Users className="h-5 w-5 text-blue-600" />
                      <span>
                        <strong>Enrolled:</strong> {selectedCourse.students} students
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <span>
                        <strong>Rating:</strong> {selectedCourse.rating}/5.0
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Award className="h-5 w-5 text-blue-600" />
                      <span>
                        <strong>Level:</strong> {selectedCourse.level}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-white">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    Course Modules
                  </h3>
                  <ul className="space-y-2">
                    {selectedCourse.modules.map((module, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-300">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <span>{module}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">What You'll Get</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Full access to all course materials and videos</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Downloadable resources and practice files</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>AI-powered study assistant to answer your questions</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Certificate of completion</span>
                  </li>
                </ul>
              </div>

              <DialogFooter>
                <div className="flex items-center justify-between w-full">
                  <div className="text-2xl font-bold text-blue-600">{selectedCourse.price}</div>
                  <Button
                    onClick={handleRegisterCourse}
                    className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900"
                    disabled={isRegistering}
                  >
                    {isRegistering ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      "Complete Registration"
                    )}
                  </Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
