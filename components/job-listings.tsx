"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  MapPin,
  Building,
  Clock,
  DollarSign,
  Briefcase,
  Filter,
  AlertCircle,
  CheckCircle,
  Upload,
  FileText,
  HourglassIcon,
  XCircle,
} from "lucide-react"

// Application status types
type ApplicationStatus = "not_applied" | "applied" | "in_review" | "interview" | "rejected" | "accepted"

// Job listings data with application status
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "SpecBee",
    logo: "/front.jpg",
    location: "Bangalore",
    type: "Full-time",
    salary: "3.70 LPA",
    posted: "2 days ago",
    expired: "1 day ago",
    skills: ["HTML", "CSS", "JavaScript", "jQuery", "React"],
    status: "not_applied" as ApplicationStatus,
    description:
      "We are looking for a talented Frontend Developer to join our team. You will be responsible for building user interfaces using modern web technologies.",
    requirements: [
      "2+ years of experience with HTML, CSS, and JavaScript",
      "Experience with React and modern frontend frameworks",
      "Understanding of responsive design principles",
      "Knowledge of browser compatibility issues and workarounds",
      "Ability to optimize web applications for maximum speed and scalability",
    ],
    responsibilities: [
      "Develop new user-facing features using React.js",
      "Build reusable components and libraries for future use",
      "Translate designs and wireframes into high-quality code",
      "Optimize components for maximum performance across devices and browsers",
      "Coordinate with the backend team to integrate UI with API services",
    ],
  },
  {
    id: 2,
    title: "Application Support (Technical Specialist)",
    company: "Cubic Logics India",
    logo: "/application.avif",
    location: "Bangalore",
    type: "Full-time",
    salary: "3 LPA",
    posted: "3 days ago",
    expired: "2 days ago",
    skills: ["Manual Testing", "SQL"],
    status: "applied" as ApplicationStatus,
    description:
      "We are seeking an Application Support Specialist to provide technical assistance and support for our software applications.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "1+ years of experience in application support or similar role",
      "Knowledge of SQL and database concepts",
      "Strong problem-solving and analytical skills",
      "Excellent communication and customer service abilities",
    ],
    responsibilities: [
      "Respond to and resolve user-reported issues and requests",
      "Monitor application performance and troubleshoot problems",
      "Perform basic SQL queries to investigate data-related issues",
      "Document solutions and maintain knowledge base",
      "Collaborate with development teams to implement fixes and improvements",
    ],
  },
  {
    id: 3,
    title: "Software Developer Trainee",
    company: "AKS Information Technology",
    logo: "/Software.avif",
    location: "Noida",
    type: "Full-time",
    salary: "5 LPA",
    posted: "3 days ago",
    expired: "2 days ago",
    skills: ["Adv Java", "Core java", "Spring boot", "Python"],
    status: "in_review" as ApplicationStatus,
    description:
      "Join our team as a Software Developer Trainee and kickstart your career in software development with hands-on training and real-world projects.",
    requirements: [
      "Bachelor's or Master's degree in Computer Science or related field",
      "Knowledge of Java programming (Core Java and Advanced Java)",
      "Familiarity with Spring Boot framework is a plus",
      "Basic understanding of Python programming",
      "Eagerness to learn and grow in a fast-paced environment",
    ],
    responsibilities: [
      "Participate in comprehensive training programs to develop technical skills",
      "Assist in developing and maintaining software applications",
      "Learn to write clean, efficient, and maintainable code",
      "Collaborate with senior developers on various projects",
      "Contribute to testing and debugging processes",
    ],
  },
  {
    id: 4,
    title: "Full Stack Intern",
    company: "Inkers Technology",
    logo: "/fullstack.jpeg",
    location: "Bangalore",
    type: "Internship",
    salary: "4 LPA",
    posted: "3 days ago",
    expired: "2 days ago",
    skills: ["Python", "React", "Java", "Python Full Stack"],
    status: "interview" as ApplicationStatus,
    description:
      "We're looking for a motivated Full Stack Intern to join our development team and gain hands-on experience with both frontend and backend technologies.",
    requirements: [
      "Currently pursuing or recently graduated with a degree in Computer Science or related field",
      "Knowledge of Python, React, and Java",
      "Understanding of web development fundamentals",
      "Familiarity with database concepts",
      "Strong problem-solving skills and attention to detail",
    ],
    responsibilities: [
      "Assist in developing and maintaining web applications",
      "Work on both frontend (React) and backend (Python/Java) components",
      "Participate in code reviews and learn best practices",
      "Help with testing and debugging applications",
      "Collaborate with the team on various projects and tasks",
    ],
  },
  {
    id: 5,
    title: "ServiceNow Developer Intern",
    company: "ITnow Inc",
    logo: "/service.jpg",
    location: "Bengaluru",
    type: "Internship",
    salary: "3 LPA",
    posted: "7 days ago",
    expired: "6 days ago",
    skills: ["Java", "JavaScript"],
    status: "rejected" as ApplicationStatus,
    description:
      "Join our team as a ServiceNow Developer Intern to learn and contribute to ServiceNow platform development and customization.",
    requirements: [
      "Currently pursuing or recently graduated with a degree in IT or Computer Science",
      "Basic knowledge of JavaScript and Java",
      "Interest in learning ServiceNow platform development",
      "Strong analytical and problem-solving skills",
      "Good communication and teamwork abilities",
    ],
    responsibilities: [
      "Learn ServiceNow platform fundamentals and development practices",
      "Assist in customizing and configuring ServiceNow instances",
      "Help develop scripts and workflows using JavaScript",
      "Participate in testing and quality assurance activities",
      "Collaborate with the team on implementation projects",
    ],
  },
  {
    id: 6,
    title: "Associate Database Administrator (DBA)",
    company: "Ahana Systems",
    logo: "/database.jpg",
    location: "Mumbai, Bengaluru",
    type: "Full-time",
    salary: "2.40 LPA",
    posted: "8 days ago",
    expired: "7 days ago",
    skills: ["SQL", "Oracle", "Python"],
    status: "accepted" as ApplicationStatus,
    description:
      "We are seeking an Associate Database Administrator to help maintain and optimize our database systems and ensure data integrity and performance.",
    requirements: [
      "Bachelor's degree in Computer Science, IT, or related field",
      "Knowledge of SQL and database concepts",
      "Familiarity with Oracle database systems",
      "Basic Python programming skills",
      "Understanding of database security and backup procedures",
    ],
    responsibilities: [
      "Assist in the day-to-day administration of database systems",
      "Help monitor database performance and troubleshoot issues",
      "Participate in backup and recovery operations",
      "Support database security implementation and maintenance",
      "Collaborate with development teams on database-related matters",
    ],
  },
  {
    id: 7,
    title: "Graduate Engineer",
    company: "Mavenir",
    logo: "/graduate.png",
    location: "Bangalore",
    type: "Full-time",
    salary: "8 LPA",
    posted: "18 days ago",
    expired: "16 days ago",
    skills: ["Core Java", "Adv Java", "Java Frameworks", "Python"],
    status: "not_applied" as ApplicationStatus,
    description:
      "Join our team as a Graduate Engineer and kickstart your career in software development. You'll work on cutting-edge technologies and contribute to innovative solutions.",
    requirements: [
      "Bachelor's or Master's degree in Computer Science, Engineering or related field",
      "Strong knowledge of Java programming (Core and Advanced)",
      "Familiarity with Java frameworks like Spring Boot",
      "Basic understanding of Python",
      "Good problem-solving skills and analytical thinking",
    ],
    responsibilities: [
      "Develop and maintain Java applications",
      "Write clean, efficient, and well-documented code",
      "Participate in code reviews and implement feedback",
      "Collaborate with cross-functional teams to deliver high-quality software",
      "Stay updated with the latest technologies and best practices",
    ],
  },
  {
    id: 8,
    title: "QA Engineer",
    company: "Tinvio",
    logo: "/analytics.jpg",
    location: "Work From Home",
    type: "Full-time",
    salary: "6 LPA",
    posted: "19 days ago",
    expired: "18 days ago",
    skills: ["Manual Testing", "Automation Testing", "Selenium"],
    status: "not_applied" as ApplicationStatus,
    description:
      "We are looking for a QA Engineer to ensure the quality of our software products through manual and automated testing processes.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "2+ years of experience in software testing",
      "Experience with manual and automated testing methodologies",
      "Proficiency in Selenium and other testing frameworks",
      "Strong attention to detail and analytical skills",
    ],
    responsibilities: [
      "Create and execute test plans and test cases",
      "Perform manual testing of web and mobile applications",
      "Develop and maintain automated test scripts using Selenium",
      "Report and track bugs using issue tracking systems",
      "Collaborate with developers to resolve issues and improve product quality",
    ],
  },
  {
    id: 9,
    title: "Frontend Engineer - React",
    company: "Tinvio",
    logo: "/front.jpg",
    location: "Work From Home",
    type: "Full-time",
    salary: "6 LPA",
    posted: "19 days ago",
    expired: "19 days ago",
    skills: ["React", "HTML", "CSS", "JS"],
    status: "not_applied" as ApplicationStatus,
    description:
      "We're seeking a talented Frontend Engineer with React expertise to build responsive and user-friendly web applications.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "2+ years of experience with React.js",
      "Strong proficiency in HTML, CSS, and JavaScript",
      "Experience with state management libraries (Redux, Context API)",
      "Knowledge of responsive design principles",
    ],
    responsibilities: [
      "Develop and maintain React-based web applications",
      "Create reusable components and libraries",
      "Optimize applications for maximum speed and scalability",
      "Collaborate with UI/UX designers to implement visual elements",
      "Ensure cross-browser compatibility and responsive design",
    ],
  },
  {
    id: 10,
    title: "Associate System Engineer",
    company: "American Chase Ltd",
    logo: "/system.png",
    location: "Indore",
    type: "Full-time",
    salary: "3.21 LPA",
    posted: "19 days ago",
    expired: "18 days ago",
    skills: ["Core Java", "Adv Java", "Java Frameworks", "Python"],
    status: "not_applied" as ApplicationStatus,
    description:
      "Join our team as an Associate System Engineer to support and maintain our enterprise systems and infrastructure.",
    requirements: [
      "Bachelor's degree in Computer Science, IT, or related field",
      "Knowledge of Java programming and frameworks",
      "Basic understanding of Python",
      "Familiarity with system administration concepts",
      "Good problem-solving and communication skills",
    ],
    responsibilities: [
      "Assist in the maintenance and troubleshooting of enterprise systems",
      "Develop and maintain Java applications",
      "Support system upgrades and migrations",
      "Document system configurations and procedures",
      "Collaborate with IT teams to resolve technical issues",
    ],
  },
  {
    id: 11,
    title: "Associate Software Engineer",
    company: "Light and Wonder Inc",
    logo: "/software_engg.jpg",
    location: "Bangalore, Pune",
    type: "Full-time",
    salary: "8.50 LPA",
    posted: "20 days ago",
    expired: "19 days ago",
    skills: ["Core Java", "Adv Java", "Java Frameworks", "HTML"],
    status: "not_applied" as ApplicationStatus,
    description:
      "We are looking for an Associate Software Engineer to join our development team and contribute to building innovative gaming solutions.",
    requirements: [
      "Bachelor's or Master's degree in Computer Science or related field",
      "Strong knowledge of Java programming",
      "Experience with Java frameworks like Spring",
      "Basic understanding of web technologies (HTML, CSS, JavaScript)",
      "Passion for gaming and entertainment technology",
    ],
    responsibilities: [
      "Develop and maintain software applications for gaming platforms",
      "Write clean, efficient, and well-documented code",
      "Participate in code reviews and implement feedback",
      "Collaborate with cross-functional teams including designers and product managers",
      "Stay updated with the latest technologies and industry trends",
    ],
  },
  {
    id: 12,
    title: "Frontend Developer Intern",
    company: "CA Monk",
    logo: "/front.jpg",
    location: "Remote",
    type: "Internship",
    salary: "4.20 LPA",
    posted: "20 days ago",
    expired: "19 days ago",
    skills: ["HTML", "CSS", "JS"],
    status: "not_applied" as ApplicationStatus,
    description:
      "We're looking for a Frontend Developer Intern to join our team and gain hands-on experience building modern web interfaces.",
    requirements: [
      "Currently pursuing or recently graduated with a degree in Computer Science or related field",
      "Knowledge of HTML, CSS, and JavaScript",
      "Familiarity with responsive design principles",
      "Basic understanding of frontend frameworks (React, Vue, or Angular)",
      "Eagerness to learn and grow in a fast-paced environment",
    ],
    responsibilities: [
      "Assist in developing and maintaining web interfaces",
      "Convert design mockups into functional web pages",
      "Implement responsive designs for various screen sizes",
      "Collaborate with senior developers and designers",
      "Participate in code reviews and learn best practices",
    ],
  },
]

export default function JobListings() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedJob, setSelectedJob] = useState<(typeof jobs)[0] | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false)
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [jobsData, setJobsData] = useState(jobs)

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()))

    if (selectedFilter === "all") return matchesSearch
    if (selectedFilter === "fulltime") return matchesSearch && job.type === "Full-time"
    if (selectedFilter === "internship") return matchesSearch && job.type === "Internship"
    if (selectedFilter === "applied") return matchesSearch && job.status !== "not_applied"
    if (selectedFilter === "not_applied") return matchesSearch && job.status === "not_applied"

    return matchesSearch
  })

  const handleApply = () => {
    setIsSubmitting(true)

    // Get the file from the input
    const fileInput = document.getElementById("resume") as HTMLInputElement
    const file = fileInput?.files?.[0]

    // In a real app, you would upload the file to a server here
    // For demo purposes, we'll just log the file details
    if (file) {
      console.log(`Resume selected: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`)
    }

    // Simulate form submission
    setTimeout(() => {
      if (selectedJob) {
        // Update job status to applied
        setJobsData((prevJobs) =>
          prevJobs.map((job) => (job.id === selectedJob.id ? { ...job, status: "applied" as ApplicationStatus } : job)),
        )
      }

      setIsSubmitting(false)
      setIsApplyDialogOpen(false)
      setIsSuccessDialogOpen(true)
    }, 2000)
  }

  // Function to get status badge based on application status
  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case "not_applied":
        return (
          <Badge variant="outline" className="text-yellow-400 border-yellow-800 bg-yellow-950">
            Not Applied
          </Badge>
        )
      case "applied":
        return (
          <Badge variant="outline" className="text-blue-400 border-blue-800 bg-blue-950">
            Applied
          </Badge>
        )
      case "in_review":
        return (
          <Badge variant="outline" className="text-purple-400 border-purple-800 bg-purple-950">
            <HourglassIcon className="h-3 w-3 mr-1" />
            In Review
          </Badge>
        )
      case "interview":
        return (
          <Badge variant="outline" className="text-orange-400 border-orange-800 bg-orange-950">
            Interview Scheduled
          </Badge>
        )
      case "rejected":
        return (
          <Badge variant="outline" className="text-red-400 border-red-800 bg-red-950">
            <XCircle className="h-3 w-3 mr-1" />
            Not Selected
          </Badge>
        )
      case "accepted":
        return (
          <Badge variant="outline" className="text-green-400 border-green-800 bg-green-950">
            <CheckCircle className="h-3 w-3 mr-1" />
            Offer Received
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="text-yellow-400 border-yellow-800 bg-yellow-950">
            Not Applied
          </Badge>
        )
    }
  }

  return (
    <>
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search jobs by title, company, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-700 text-white"
            />
          </div>
          <div className="flex gap-4">
            <Select defaultValue="all" onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-[180px] bg-gray-900 border-gray-700 text-white">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  <SelectValue placeholder="Filter Jobs" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gray-700 text-white">
                <SelectItem value="all">All Jobs</SelectItem>
                <SelectItem value="fulltime">Full-time</SelectItem>
                <SelectItem value="internship">Internship</SelectItem>
                <SelectItem value="applied">Applied Jobs</SelectItem>
                <SelectItem value="not_applied">Not Applied</SelectItem>
              </SelectContent>
            </Select>

            <Button className="bg-blue-600 hover:bg-blue-700">Search</Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-gray-300">Showing {filteredJobs.length} job opportunities</p>
          <Tabs defaultValue="grid" className="w-[200px]">
            <TabsList className="bg-gray-800">
              <TabsTrigger value="grid" className="data-[state=active]:bg-gray-700">
                Grid
              </TabsTrigger>
              <TabsTrigger value="list" className="data-[state=active]:bg-gray-700">
                List
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job) => (
          <Card
            key={job.id}
            className="bg-gray-800 border-gray-700 overflow-hidden hover:border-gray-600 transition-all"
          >
            <CardHeader className="p-4 border-b border-gray-700 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-md bg-gray-700 flex items-center justify-center">
                  <Image
                    src={job.logo || "/placeholder.svg"}
                    alt={job.company}
                    width={60}
                    height={60}
                    className="rounded-md"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-white">{job.company}</h3>
                  <div className="flex items-center text-gray-400 text-sm">
                    <MapPin className="h-3 w-3 mr-1" />
                    {job.location}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-blue-400">{job.salary}</span>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold text-white mb-3">{job.title}</h2>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, index) => (
                  <Badge key={index} variant="outline" className="bg-gray-700 text-blue-300 border-gray-600">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  Posted {job.posted}
                </div>
                <div className="flex items-center text-red-400">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  Expired {job.expired}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Briefcase className="h-4 w-4 text-gray-400" />
                {job.type}
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between">
              {getStatusBadge(job.status)}
              <Button
                variant="default"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  setSelectedJob(job)
                  setIsDialogOpen(true)
                }}
              >
                Check Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Job Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-4xl">
          {selectedJob && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-md bg-gray-800 flex items-center justify-center">
                    <Image
                      src={selectedJob.logo || "/placeholder.svg"}
                      alt={selectedJob.company}
                      width={60}
                      height={60}
                      className="rounded-md"
                    />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">{selectedJob.title}</DialogTitle>
                    <DialogDescription className="text-gray-400 flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      {selectedJob.company} • <MapPin className="h-4 w-4" /> {selectedJob.location}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                <div className="col-span-2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Job Description</h3>
                      <p className="text-gray-300">{selectedJob.description}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Requirements</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        {selectedJob.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Responsibilities</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        {selectedJob.responsibilities.map((resp, index) => (
                          <li key={index}>{resp}</li>
                        ))}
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
                          <span className="text-white font-medium">{selectedJob.salary}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Briefcase className="h-4 w-4 text-blue-400" />
                            <span>Job Type</span>
                          </div>
                          <span className="text-white font-medium">{selectedJob.type}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Clock className="h-4 w-4 text-blue-400" />
                            <span>Posted</span>
                          </div>
                          <span className="text-white font-medium">{selectedJob.posted}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-300">
                            <AlertCircle className="h-4 w-4 text-red-400" />
                            <span>Expired</span>
                          </div>
                          <span className="text-white font-medium">{selectedJob.expired}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Application Status</h3>
                      <div className="p-3 bg-gray-900 rounded-lg border border-gray-700">
                        {getStatusBadge(selectedJob.status)}
                        <p className="text-gray-300 text-sm mt-2">
                          {selectedJob.status === "not_applied" && "You haven't applied to this job yet."}
                          {selectedJob.status === "applied" && "Your application has been submitted."}
                          {selectedJob.status === "in_review" && "Your application is being reviewed by the employer."}
                          {selectedJob.status === "interview" &&
                            "Congratulations! You've been selected for an interview."}
                          {selectedJob.status === "rejected" &&
                            "Unfortunately, your application wasn't selected for this position."}
                          {selectedJob.status === "accepted" &&
                            "Congratulations! You've received an offer for this position."}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Required Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedJob.skills.map((skill, index) => (
                          <Badge key={index} className="bg-blue-900 text-blue-200 hover:bg-blue-800">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    {selectedJob.status === "not_applied" ? (
                      <Button
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        onClick={() => {
                          setIsDialogOpen(false)
                          setIsApplyDialogOpen(true)
                        }}
                      >
                        Apply for this Position
                      </Button>
                    ) : selectedJob.status === "applied" || selectedJob.status === "in_review" ? (
                      <Button className="w-full bg-gray-700 hover:bg-gray-600">Application in Progress</Button>
                    ) : selectedJob.status === "interview" ? (
                      <Button className="w-full bg-orange-600 hover:bg-orange-700">Prepare for Interview</Button>
                    ) : selectedJob.status === "rejected" ? (
                      <Button className="w-full bg-gray-700 hover:bg-gray-600" disabled>
                        Application Closed
                      </Button>
                    ) : (
                      <Button className="w-full bg-green-600 hover:bg-green-700">View Offer Details</Button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Job Application Dialog */}
      <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-2xl">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-white">Apply for {selectedJob.title}</DialogTitle>
                <DialogDescription className="text-gray-400">
                  Complete the form below to apply for this position at {selectedJob.company}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-white">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="Enter your first name"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-white">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Enter your last name"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    placeholder="Enter your phone number"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="resume" className="text-white">
                      Resume/CV
                    </Label>
                    <span className="text-xs text-gray-400">PDF, DOCX (Max 5MB)</span>
                  </div>
                  <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center relative">
                    <input
                      type="file"
                      id="resume"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      accept=".pdf,.docx,.doc"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          // Update UI to show selected file
                          const fileNameElement = document.getElementById("selected-file-name")
                          if (fileNameElement) {
                            fileNameElement.textContent = file.name
                            fileNameElement.classList.remove("hidden")
                          }

                          const uploadIcon = document.getElementById("upload-icon")
                          if (uploadIcon) {
                            uploadIcon.classList.add("text-green-500")
                          }

                          const uploadText = document.getElementById("upload-text")
                          if (uploadText) {
                            uploadText.textContent = "File selected - click to change"
                          }
                        }
                      }}
                    />
                    <div className="flex flex-col items-center gap-2 pointer-events-none">
                      <Upload id="upload-icon" className="h-8 w-8 text-gray-500" />
                      <p id="upload-text" className="text-sm text-gray-400">
                        Drag and drop your resume here, or click to browse
                      </p>
                      <p id="selected-file-name" className="text-sm text-green-400 font-medium mt-2 hidden"></p>
                      <Button variant="outline" className="mt-2 border-gray-700 text-gray-300 pointer-events-none">
                        <FileText className="h-4 w-4 mr-2" />
                        Browse Files
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coverLetter" className="text-white">
                    Cover Letter
                  </Label>
                  <Textarea
                    id="coverLetter"
                    placeholder="Tell us why you're a good fit for this position..."
                    className="bg-gray-800 border-gray-700 text-white min-h-[120px]"
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox id="terms" className="mt-1 data-[state=checked]:bg-blue-600 border-gray-600" />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="terms" className="text-sm font-medium leading-none text-gray-300">
                      I agree to the terms and conditions and privacy policy
                    </Label>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsApplyDialogOpen(false)}
                  className="border-gray-700 text-gray-300"
                >
                  Cancel
                </Button>
                <Button onClick={handleApply} className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-md">
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="h-16 w-16 rounded-full bg-green-900/30 flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <DialogTitle className="text-2xl text-white mb-2">Application Submitted!</DialogTitle>
            <DialogDescription className="text-gray-300 max-w-sm">
              Your application has been successfully submitted. We'll review your application and get back to you soon.
            </DialogDescription>

            <Button className="mt-6 bg-blue-600 hover:bg-blue-700" onClick={() => setIsSuccessDialogOpen(false)}>
              Back to Job Listings
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
