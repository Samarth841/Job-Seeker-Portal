"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Briefcase,
  Code,
  BarChart,
  Palette,
  Megaphone,
  DollarSign,
  GraduationCap,
  Clock,
  MapPin,
  X,
  Building,
  Sparkles,
  CheckCircle,
  Users,
  Star,
  Play,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Career opportunities data organized by category
const opportunities = {
  development: [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Innovations Inc.",
      location: "Remote / New York",
      salary: "$80,000 - $120,000",
      type: "Full-time",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      description:
        "Build modern, responsive web applications using React and Next.js. Work with a team of designers and backend developers to create seamless user experiences.",
      image: "/front.jpg",
      logo: "/front.jpg",
    },
    {
      id: 2,
      title: "Full Stack Engineer",
      company: "Global Solutions",
      location: "Hybrid / San Francisco",
      salary: "$100,000 - $150,000",
      type: "Full-time",
      skills: ["React", "Node.js", "MongoDB", "AWS"],
      description:
        "Develop end-to-end web applications, from database design to frontend implementation. Work on challenging problems and scale applications to millions of users.",
      image: "/fullstack.jpeg",
      logo: "/fullstack.jpeg",
    },
    {
      id: 3,
      title: "Mobile App Developer",
      company: "AppWorks Studio",
      location: "Remote / Austin",
      salary: "$90,000 - $130,000",
      type: "Full-time",
      skills: ["React Native", "JavaScript", "iOS", "Android"],
      description:
        "Create cross-platform mobile applications using React Native. Implement complex features and ensure smooth performance across different devices.",
      image: "/mobile.jpeg",
      logo: "/mob_logo.jpg",
    },
  ],
  dataScience: [
    {
      id: 4,
      title: "Data Scientist",
      company: "Analytics Pro",
      location: "Remote / Boston",
      salary: "$95,000 - $140,000",
      type: "Full-time",
      skills: ["Python", "Machine Learning", "SQL", "Data Visualization"],
      description:
        "Analyze complex datasets to extract insights and build predictive models. Work with stakeholders to translate business problems into data solutions.",
      image: "/data.jpg",
      logo: "/data.jpg",
    },
    {
      id: 5,
      title: "Machine Learning Engineer",
      company: "AI Innovations",
      location: "Hybrid / Seattle",
      salary: "$110,000 - $160,000",
      type: "Full-time",
      skills: ["Python", "TensorFlow", "PyTorch", "MLOps"],
      description:
        "Design and implement machine learning models for production. Optimize model performance and work on cutting-edge AI applications.",
      image: "/ML.jpg",
      logo: "/ML.jpg",
    },
    {
      id: 6,
      title: "Business Intelligence Analyst",
      company: "Data Insights Corp",
      location: "Remote / Chicago",
      salary: "$75,000 - $110,000",
      type: "Full-time",
      skills: ["SQL", "Tableau", "Power BI", "Excel"],
      description:
        "Create dashboards and reports to help business leaders make data-driven decisions. Transform raw data into actionable insights.",
      image: "/database.jpg",
      logo: "/database.jpg",
    },
  ],
  design: [
    {
      id: 7,
      title: "UX/UI Designer",
      company: "Creative Solutions",
      location: "Remote / Los Angeles",
      salary: "$85,000 - $125,000",
      type: "Full-time",
      skills: ["Figma", "User Research", "Prototyping", "Interaction Design"],
      description:
        "Design intuitive and beautiful user interfaces for web and mobile applications. Conduct user research and usability testing to improve product experiences.",
      image: "/UIUX.jpg",
      logo: "/UIUX.jpg",
    },
    {
      id: 8,
      title: "Product Designer",
      company: "Design Forward",
      location: "Hybrid / Portland",
      salary: "$90,000 - $135,000",
      type: "Full-time",
      skills: ["UI/UX", "Design Systems", "User Testing", "Adobe Creative Suite"],
      description:
        "Lead the design process from concept to implementation. Collaborate with product managers and engineers to create cohesive product experiences.",
      image: "/Product.jpg",
      logo: "/Product.jpg",
    },
    {
      id: 9,
      title: "Interaction Designer",
      company: "User Experience Inc",
      location: "Remote / Denver",
      salary: "$80,000 - $120,000",
      type: "Full-time",
      skills: ["Motion Design", "Prototyping", "User Research", "Accessibility"],
      description:
        "Create engaging and accessible interactive experiences. Focus on micro-interactions and animations that enhance user experience.",
      image: "/UX_inc.png",
      logo: "/UX_inc.png",
    },
  ],
  marketing: [
    {
      id: 10,
      title: "Digital Marketing Specialist",
      company: "Growth Hackers",
      location: "Remote / Miami",
      salary: "$70,000 - $100,000",
      type: "Full-time",
      skills: ["SEO", "Content Marketing", "Social Media", "Google Analytics"],
      description:
        "Develop and implement digital marketing strategies to increase brand awareness and drive conversions. Analyze campaign performance and optimize for results.",
      image: "/Marketing.jpg",
      logo: "/Marketing.jpg",
    },
    {
      id: 11,
      title: "Content Strategist",
      company: "Content Kings",
      location: "Hybrid / Atlanta",
      salary: "$75,000 - $110,000",
      type: "Full-time",
      skills: ["Content Creation", "SEO", "Editorial Planning", "Analytics"],
      description:
        "Create and manage content strategies that align with business goals. Develop editorial calendars and work with writers to produce high-quality content.",
      image: "/content.jpg",
      logo: "/content_king.jpg",
    },
    {
      id: 12,
      title: "Social Media Manager",
      company: "Social Buzz Agency",
      location: "Remote / Nashville",
      salary: "$65,000 - $95,000",
      type: "Full-time",
      skills: ["Social Media Platforms", "Content Creation", "Community Management", "Analytics"],
      description:
        "Manage social media presence across multiple platforms. Create engaging content and build community engagement to increase brand loyalty.",
      image: "/social.avif",
      logo: "/social_buzz.jpg",
    },
  ],
}

export default function OpportunitiesList() {
  const [selectedCategory, setSelectedCategory] = useState("development")
  const [selectedJobDetails, setSelectedJobDetails] = useState<
    (typeof opportunities)[keyof typeof opportunities][0] | null
  >(null)
  const [isJobDetailsOpen, setIsJobDetailsOpen] = useState(false)
  const [isCourseDetailsOpen, setIsCourseDetailsOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<string>("")

  const handleClose = () => {
    setIsJobDetailsOpen(false)
    setIsCourseDetailsOpen(false)
    setSelectedJobDetails(null)
    setSelectedCourse("")
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "development":
        return <Code className="h-5 w-5" />
      case "dataScience":
        return <BarChart className="h-5 w-5" />
      case "design":
        return <Palette className="h-5 w-5" />
      case "marketing":
        return <Megaphone className="h-5 w-5" />
      default:
        return <Briefcase className="h-5 w-5" />
    }
  }

  const handleCourseLearnMore = (courseCategory: string) => {
    // Close the opportunities dialog first
    // document.getElementById("opportunities-dialog")?.closest() // Removed invalid call

    // Then set the selected course and open the course details dialog
    setSelectedCourse(courseCategory)
    setIsCourseDetailsOpen(true)
  }

  return (
    <div className="bg-gray-900 rounded-lg shadow-xl w-[90vw] max-w-5xl max-h-[85vh] overflow-hidden flex flex-col border border-gray-800">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="h-6 w-6" />
            Career Opportunities
          </h2>
          <p className="text-blue-200 mt-1">Discover potential career paths after completing our courses</p>
        </div>
        <Button variant="ghost" size="icon" onClick={handleClose} className="text-white hover:bg-blue-800/50">
          <X className="h-6 w-6" />
        </Button>
      </div>

      <div className="p-6 overflow-y-auto flex-1">
        <Tabs
          defaultValue="development"
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          className="w-full"
        >
          <TabsList className="grid grid-cols-4 mb-6 bg-gray-800">
            <TabsTrigger value="development" className="flex items-center gap-1 data-[state=active]:bg-gray-700">
              <Code className="h-4 w-4" />
              <span className="hidden sm:inline">Development</span>
            </TabsTrigger>
            <TabsTrigger value="dataScience" className="flex items-center gap-1 data-[state=active]:bg-gray-700">
              <BarChart className="h-4 w-4" />
              <span className="hidden sm:inline">Data Science</span>
            </TabsTrigger>
            <TabsTrigger value="design" className="flex items-center gap-1 data-[state=active]:bg-gray-700">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Design</span>
            </TabsTrigger>
            <TabsTrigger value="marketing" className="flex items-center gap-1 data-[state=active]:bg-gray-700">
              <Megaphone className="h-4 w-4" />
              <span className="hidden sm:inline">Marketing</span>
            </TabsTrigger>
          </TabsList>

          {Object.entries(opportunities).map(([category, jobs]) => (
            <TabsContent key={category} value={category} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                  <Card
                    key={job.id}
                    className="overflow-hidden hover:shadow-md transition-shadow bg-gray-800 border-gray-700"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-gray-700 flex items-center justify-center">
                            <Image
                              src={job.image || "/application.avif"}
                              alt={job.company}
                              width={60}
                              height={60}
                              className="rounded-md"
                            />
                          </div>
                          <div>
                            <CardTitle className="text-lg text-white">{job.title}</CardTitle>
                            <CardDescription className="flex items-center gap-1 text-gray-400">
                              <Building className="h-3 w-3" />
                              {job.company}
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          {job.salary}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Clock className="h-4 w-4 text-gray-400" />
                          {job.type}
                        </div>
                        <p className="text-sm text-gray-300 mt-2">{job.description}</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {job.skills.map((skill, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="bg-blue-900/30 text-blue-300 hover:bg-blue-900/50"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-1 text-sm text-blue-400">
                          <GraduationCap className="h-4 w-4" />
                          <span>Course Required</span>
                        </div>
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedJobDetails(job)
                            setIsJobDetailsOpen(true)
                          }}
                        >
                          Learn More
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                  How Our Courses Prepare You
                </h3>
                <p className="text-gray-300 mb-3">
                  Our comprehensive curriculum is designed to equip you with the skills needed for these in-demand
                  roles:
                </p>
                <ul className="space-y-2">
                  {category === "development" && (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Code className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Hands-on projects building real-world applications</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Code className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">
                          Modern frameworks and libraries used by top tech companies
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Code className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Best practices for clean, maintainable code</span>
                      </li>
                    </>
                  )}

                  {category === "dataScience" && (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <BarChart className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Practical experience with real-world datasets</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <BarChart className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Machine learning algorithms and statistical analysis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <BarChart className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Data visualization and communication techniques</span>
                      </li>
                    </>
                  )}

                  {category === "design" && (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Palette className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">User-centered design principles and methodologies</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Palette className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Industry-standard design tools and workflows</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Palette className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Portfolio development with professional projects</span>
                      </li>
                    </>
                  )}

                  {category === "marketing" && (
                    <>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Megaphone className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Comprehensive digital marketing strategy development</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Megaphone className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Analytics and data-driven marketing techniques</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                          <Megaphone className="h-3 w-3" />
                        </div>
                        <span className="text-gray-300">Content creation and campaign management skills</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
              {category === "development" && (
                <Button
                  className="w-full mt-3 bg-blue-600 hover:bg-blue-700"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCourseLearnMore("development")
                  }}
                >
                  View Course
                </Button>
              )}
              {category === "dataScience" && (
                <Button
                  className="w-full mt-3 bg-blue-600 hover:bg-blue-700"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCourseLearnMore("dataScience")
                  }}
                >
                  View Course
                </Button>
              )}
              {category === "design" && (
                <Button
                  className="w-full mt-3 bg-blue-600 hover:bg-blue-700"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCourseLearnMore("design")
                  }}
                >
                  View Course
                </Button>
              )}
              {category === "marketing" && (
                <Button
                  className="w-full mt-3 bg-blue-600 hover:bg-blue-700"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCourseLearnMore("marketing")
                  }}
                >
                  View Course
                </Button>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <div className="border-t border-gray-700 p-4 bg-gray-800 flex justify-between items-center">
        <p className="text-sm text-gray-400">New opportunities are added regularly. Check back often!</p>
        <Button onClick={handleClose} variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-700">
          Close
        </Button>
      </div>
      {/* Job Details Dialog */}
      <Dialog open={isJobDetailsOpen} onOpenChange={setIsJobDetailsOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-4xl job-details-dialog">
          {selectedJobDetails && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-md bg-gray-800 flex items-center justify-center">
                    <Image
                      src={selectedJobDetails.logo || "/placeholder.svg"}
                      alt={selectedJobDetails.company}
                      width={60}
                      height={60}
                      className="rounded-md"
                    />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">{selectedJobDetails.title}</DialogTitle>
                    <DialogDescription className="text-gray-400 flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      {selectedJobDetails.company} • <MapPin className="h-4 w-4" /> {selectedJobDetails.location}
                    </DialogDescription>
                  </div>
                </div>
                <div className="mt-2 bg-blue-900/20 p-2 rounded-md border border-blue-800/30">
                  <p className="text-blue-300 text-sm">
                    This position requires skills from our{" "}
                    {selectedCategory === "development"
                      ? "Web Development"
                      : selectedCategory === "dataScience"
                        ? "Data Science"
                        : selectedCategory === "design"
                          ? "UX/UI Design"
                          : "Digital Marketing"}{" "}
                    course.
                  </p>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                <div className="col-span-2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Job Description</h3>
                      <p className="text-gray-300">{selectedJobDetails.description}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Key Responsibilities</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Design and develop user interfaces using modern web technologies</li>
                        <li>Collaborate with cross-functional teams to define, design, and ship new features</li>
                        <li>Ensure the technical feasibility of UI/UX designs</li>
                        <li>Optimize applications for maximum speed and scalability</li>
                        <li>Maintain code quality, organization, and automatization</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Required Skills</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {selectedJobDetails.skills.map((skill, index) => (
                          <Badge key={index} className="bg-blue-900 text-blue-200 hover:bg-blue-800">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Qualifications</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Bachelor's degree in Computer Science or related field (or equivalent experience)</li>
                        <li>2+ years of experience with modern web technologies</li>
                        <li>Strong understanding of UI/UX design principles</li>
                        <li>Excellent problem-solving skills and attention to detail</li>
                        <li>Good communication and teamwork abilities</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Job Overview</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <DollarSign className="h-4 w-4 text-blue-400" />
                            <span>Salary</span>
                          </div>
                          <span className="text-white font-medium">{selectedJobDetails.salary}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Briefcase className="h-4 w-4 text-blue-400" />
                            <span>Job Type</span>
                          </div>
                          <span className="text-white font-medium">{selectedJobDetails.type}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <GraduationCap className="h-4 w-4 text-blue-400" />
                            <span>Education</span>
                          </div>
                          <span className="text-white font-medium">Bachelor's Degree</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Clock className="h-4 w-4 text-blue-400" />
                            <span>Experience</span>
                          </div>
                          <span className="text-white font-medium">2+ years</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <GraduationCap className="h-5 w-5 text-blue-400" />
                        Recommended Course
                      </h3>
                      <Card className="bg-gray-700 border-gray-600">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-10 w-10 rounded-full bg-blue-900/30 flex items-center justify-center">
                              {selectedCategory === "development" && <Code className="h-5 w-5 text-blue-400" />}
                              {selectedCategory === "dataScience" && <BarChart className="h-5 w-5 text-blue-400" />}
                              {selectedCategory === "design" && <Palette className="h-5 w-5 text-blue-400" />}
                              {selectedCategory === "marketing" && <Megaphone className="h-5 w-5 text-blue-400" />}
                            </div>
                            <div>
                              <h4 className="font-medium text-white">
                                {selectedCategory === "development" && "Web Development Masterclass"}
                                {selectedCategory === "dataScience" && "Data Science Essentials"}
                                {selectedCategory === "design" && "UX/UI Design Fundamentals"}
                                {selectedCategory === "marketing" && "Digital Marketing Strategy"}
                              </h4>
                            </div>
                          </div>
                          <p className="text-sm text-gray-300">
                            This course will prepare you with all the skills needed for this position.
                          </p>
                          <Button
                            className="w-full mt-3 bg-blue-600 hover:bg-blue-700"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleCourseLearnMore(selectedCategory)
                              setIsJobDetailsOpen(false)
                            }}
                          >
                            View Course Details
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Apply for this Position</Button>
                    <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-gray-800">
                      Save for Later
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mt-4">
                <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                  Why This Job Matches Your Profile
                </h3>
                <p className="text-gray-300 mb-3">
                  Based on your course enrollment and skills, you're a strong match for this position:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <span className="text-gray-300">Your skills match 85% of job requirements</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <span className="text-gray-300">Your course completion aligns with this role</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center mt-0.5">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <span className="text-gray-300">This role has high growth potential</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      {/* Course Details Dialog */}
      <Dialog open={isCourseDetailsOpen} onOpenChange={setIsCourseDetailsOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-4xl course-details-dialog">
          {selectedCourse && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-blue-900/30 flex items-center justify-center">
                    {selectedCourse === "development" && <Code className="h-6 w-6 text-blue-400" />}
                    {selectedCourse === "dataScience" && <BarChart className="h-6 w-6 text-blue-400" />}
                    {selectedCourse === "design" && <Palette className="h-6 w-6 text-blue-400" />}
                    {selectedCourse === "marketing" && <Megaphone className="h-6 w-6 text-blue-400" />}
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">
                      {selectedCourse === "development" && "Web Development Masterclass"}
                      {selectedCourse === "dataScience" && "Data Science Essentials"}
                      {selectedCourse === "design" && "UX/UI Design Fundamentals"}
                      {selectedCourse === "marketing" && "Digital Marketing Strategy"}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Comprehensive curriculum to prepare you for a career in
                      {selectedCourse === "development" && " web development"}
                      {selectedCourse === "dataScience" && " data science"}
                      {selectedCourse === "design" && " UX/UI design"}
                      {selectedCourse === "marketing" && " digital marketing"}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                <div className="col-span-2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Course Overview</h3>
                      <p className="text-gray-300">
                        {selectedCourse === "development" &&
                          "Our Web Development Masterclass is designed to take you from beginner to professional developer. You'll learn modern web technologies including HTML5, CSS3, JavaScript, React, and Next.js, along with backend development using Node.js and database integration."}
                        {selectedCourse === "dataScience" &&
                          "The Data Science Essentials course provides a comprehensive introduction to data analysis, visualization, and machine learning. You'll master Python programming, data manipulation with Pandas, statistical analysis, and both supervised and unsupervised learning techniques."}
                        {selectedCourse === "design" &&
                          "The UX/UI Design Fundamentals course teaches you the principles of user-centered design, wireframing, prototyping, and visual design. You'll learn industry-standard tools and workflows while building a professional portfolio of design projects."}
                        {selectedCourse === "marketing" &&
                          "Our Digital Marketing Strategy course covers all aspects of online marketing, including SEO, content marketing, social media, email campaigns, paid advertising, analytics, and marketing automation. You'll develop practical skills through real-world marketing projects."}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Course Modules</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedCourse === "development" && (
                          <>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 1: HTML5 & CSS3 Fundamentals</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Document structure and semantic HTML</li>
                                <li>• CSS selectors and styling</li>
                                <li>• Responsive design with Flexbox and Grid</li>
                                <li>• CSS animations and transitions</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 2: JavaScript ES6+ Deep Dive</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• JavaScript fundamentals and ES6 features</li>
                                <li>• DOM manipulation and events</li>
                                <li>• Asynchronous JavaScript with Promises</li>
                                <li>• Error handling and debugging</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 3: React Hooks & Context API</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• React component architecture</li>
                                <li>• State management with hooks</li>
                                <li>• Context API for global state</li>
                                <li>• Building reusable components</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 4: Next.js App Router</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Server and client components</li>
                                <li>• File-based routing system</li>
                                <li>• Data fetching strategies</li>
                                <li>• Deployment and optimization</li>
                              </ul>
                            </div>
                          </>
                        )}

                        {selectedCourse === "dataScience" && (
                          <>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 1: Introduction to Python</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Python syntax and data structures</li>
                                <li>• Control flow and functions</li>
                                <li>• Object-oriented programming</li>
                                <li>• Python for data science</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 2: Data Manipulation with Pandas</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• DataFrames and Series</li>
                                <li>• Data cleaning and preprocessing</li>
                                <li>• Data transformation techniques</li>
                                <li>• Working with time series data</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 3: Data Visualization</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Visualization principles</li>
                                <li>• Matplotlib and Seaborn</li>
                                <li>• Interactive visualizations</li>
                                <li>• Dashboard creation</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 4: Machine Learning Basics</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Supervised learning algorithms</li>
                                <li>• Unsupervised learning</li>
                                <li>• Model evaluation and validation</li>
                                <li>• Feature engineering</li>
                              </ul>
                            </div>
                          </>
                        )}

                        {selectedCourse === "design" && (
                          <>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 1: Design Principles</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Visual design fundamentals</li>
                                <li>• Color theory and typography</li>
                                <li>• Layout and composition</li>
                                <li>• Design systems</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 2: User Research Methods</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• User personas and journeys</li>
                                <li>• Conducting user interviews</li>
                                <li>• Usability testing</li>
                                <li>• Analyzing research data</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 3: Wireframing & Prototyping</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Low and high-fidelity wireframes</li>
                                <li>• Interactive prototyping</li>
                                <li>• User flow design</li>
                                <li>• Design tools (Figma, Adobe XD)</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 4: Interaction Design</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Microinteractions</li>
                                <li>• Animation principles</li>
                                <li>• Accessibility in design</li>
                                <li>• Mobile and responsive design</li>
                              </ul>
                            </div>
                          </>
                        )}

                        {selectedCourse === "marketing" && (
                          <>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 1: Marketing Fundamentals</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Digital marketing landscape</li>
                                <li>• Marketing strategy development</li>
                                <li>• Target audience identification</li>
                                <li>• Brand positioning</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 2: SEO & Content Marketing</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Search engine optimization</li>
                                <li>• Content strategy and creation</li>
                                <li>• Keyword research</li>
                                <li>• Content distribution</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 3: Social Media Marketing</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Platform-specific strategies</li>
                                <li>• Community management</li>
                                <li>• Social media advertising</li>
                                <li>• Content calendar planning</li>
                              </ul>
                            </div>
                            <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                              <h4 className="font-medium text-white mb-2">Module 4: Analytics & Reporting</h4>
                              <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Google Analytics implementation</li>
                                <li>• Key performance indicators</li>
                                <li>• Data-driven decision making</li>
                                <li>• Reporting and visualization</li>
                              </ul>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Learning Outcomes</h3>
                      <ul className="space-y-2">
                        {selectedCourse === "development" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Build responsive, interactive web applications using modern frameworks
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Implement server-side rendering and API routes with Next.js
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">Create and manage databases for web applications</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">Deploy and optimize web applications for production</span>
                            </li>
                          </>
                        )}

                        {selectedCourse === "dataScience" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Analyze and visualize complex datasets to extract insights
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Build and evaluate machine learning models for prediction and classification
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">Clean and preprocess data for analysis</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Communicate data findings effectively through visualization
                              </span>
                            </li>
                          </>
                        )}

                        {selectedCourse === "design" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Create user-centered designs based on research and best practices
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Develop wireframes, prototypes, and high-fidelity designs
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Conduct usability testing and iterate designs based on feedback
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">Build a professional UX/UI design portfolio</span>
                            </li>
                          </>
                        )}

                        {selectedCourse === "marketing" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">Develop comprehensive digital marketing strategies</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Implement SEO techniques to improve website visibility
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">Create and manage effective social media campaigns</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                              <span className="text-gray-300">
                                Analyze marketing performance and optimize campaigns
                              </span>
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Course Details</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Clock className="h-4 w-4 text-blue-400" />
                            <span>Duration</span>
                          </div>
                          <span className="text-white font-medium">
                            {selectedCourse === "development" && "12 weeks"}
                            {selectedCourse === "dataScience" && "10 weeks"}
                            {selectedCourse === "design" && "8 weeks"}
                            {selectedCourse === "marketing" && "6 weeks"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Users className="h-4 w-4 text-blue-400" />
                            <span>Enrolled</span>
                          </div>
                          <span className="text-white font-medium">
                            {selectedCourse === "development" && "1,245 students"}
                            {selectedCourse === "dataScience" && "987 students"}
                            {selectedCourse === "design" && "756 students"}
                            {selectedCourse === "marketing" && "543 students"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Star className="h-4 w-4 text-blue-400" />
                            <span>Rating</span>
                          </div>
                          <span className="text-white font-medium">
                            {selectedCourse === "development" && "4.8/5.0"}
                            {selectedCourse === "dataScience" && "4.6/5.0"}
                            {selectedCourse === "design" && "4.7/5.0"}
                            {selectedCourse === "marketing" && "4.5/5.0"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <DollarSign className="h-4 w-4 text-blue-400" />
                            <span>Price</span>
                          </div>
                          <span className="text-white font-medium">
                            {selectedCourse === "development" && "$99.99"}
                            {selectedCourse === "dataScience" && "$89.99"}
                            {selectedCourse === "design" && "$79.99"}
                            {selectedCourse === "marketing" && "$69.99"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">What You'll Get</h3>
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
                        <li className="flex items-center gap-2 text-gray-300">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Job placement assistance</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-700">
                      <h3 className="text-lg font-semibold text-white mb-3">Related Job Opportunities</h3>
                      <ul className="space-y-2">
                        {selectedCourse === "development" && (
                          <>
                            <li className="text-gray-300">• Frontend Developer</li>
                            <li className="text-gray-300">• Full Stack Engineer</li>
                            <li className="text-gray-300">• React Developer</li>
                            <li className="text-gray-300">• Next.js Specialist</li>
                          </>
                        )}

                        {selectedCourse === "dataScience" && (
                          <>
                            <li className="text-gray-300">• Data Scientist</li>
                            <li className="text-gray-300">• Data Analyst</li>
                            <li className="text-gray-300">• Machine Learning Engineer</li>
                            <li className="text-gray-300">• Business Intelligence Analyst</li>
                          </>
                        )}

                        {selectedCourse === "design" && (
                          <>
                            <li className="text-gray-300">• UX/UI Designer</li>
                            <li className="text-gray-300">• Product Designer</li>
                            <li className="text-gray-300">• Interaction Designer</li>
                            <li className="text-gray-300">• Visual Designer</li>
                          </>
                        )}

                        {selectedCourse === "marketing" && (
                          <>
                            <li className="text-gray-300">• Digital Marketing Specialist</li>
                            <li className="text-gray-300">• SEO Specialist</li>
                            <li className="text-gray-300">• Content Strategist</li>
                            <li className="text-gray-300">• Social Media Manager</li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex gap-3">
                      <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                        <GraduationCap className="h-4 w-4 mr-2" />
                        Enroll Now
                      </Button>
                      <Button className="flex-1 bg-green-600 hover:bg-green-700">
                        <Play className="h-4 w-4 mr-2" />
                        Preview Course
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
