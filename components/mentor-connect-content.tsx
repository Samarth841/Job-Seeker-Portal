"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import {
  CalendarIcon,
  Search,
  Star,
  Filter,
  Briefcase,
  Clock,
  Users,
  MessageSquare,
  Video,
  CalendarCheck,
  ChevronRight,
  MapPin,
  GraduationCap,
  Award,
  ThumbsUp,
  CheckCircle2,
} from "lucide-react"
import Link from "next/link"

// Sample mentor data
const mentors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Senior Software Engineer",
    company: "Google",
    image: "/Sarah.jpg",
    rating: 4.9,
    reviews: 124,
    expertise: ["React", "Node.js", "System Design"],
    experience: "12 years",
    price: "$75",
    availability: "Next available: Tomorrow",
    location: "San Francisco, CA (Remote available)",
    education: "Ph.D. Computer Science, Stanford University",
    bio: "I've been working in tech for over 12 years, with experience at Google, Microsoft, and several startups. I specialize in frontend development, system architecture, and helping developers level up their skills. I'm passionate about mentoring the next generation of engineers.",
    achievements: [
      "Led engineering teams of 20+ developers",
      "Contributed to React core library",
      "Published 15+ technical articles",
      "Speaker at React Conf 2022",
    ],
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager",
    company: "Amazon",
    image: "/Michael.jpg",
    rating: 4.8,
    reviews: 98,
    expertise: ["Product Strategy", "UX Design", "Agile Methodologies"],
    experience: "8 years",
    price: "$65",
    availability: "Next available: Today",
    location: "Seattle, WA (Remote available)",
    education: "MBA, Harvard Business School",
    bio: "Product leader with experience at Amazon and Airbnb. I help aspiring product managers understand the role, prepare for interviews, and develop the skills needed to excel in product management. My mentees have gone on to secure roles at top tech companies.",
    achievements: [
      "Launched 5 successful products with $10M+ revenue",
      "Managed cross-functional teams of 15+ people",
      "Increased product conversion by 35%",
      "Mentor at Product School",
    ],
  },
  {
    id: 3,
    name: "Priya Patel",
    role: "Data Scientist",
    company: "Netflix",
    image: "/Priya.jpg",
    rating: 4.7,
    reviews: 87,
    expertise: ["Machine Learning", "Python", "Data Visualization"],
    experience: "6 years",
    price: "$60",
    availability: "Next available: Friday",
    location: "Los Angeles, CA (Remote only)",
    education: "M.S. Data Science, UC Berkeley",
    bio: "Data scientist with experience in recommendation systems and predictive analytics. I help aspiring data scientists build their portfolios, prepare for technical interviews, and understand how to apply theoretical knowledge to real-world problems.",
    achievements: [
      "Built Netflix's content recommendation algorithm",
      "Published research in top ML conferences",
      "Developed data science curriculum for bootcamp",
      "Mentored 50+ data scientists",
    ],
  },
  {
    id: 4,
    name: "James Wilson",
    role: "UX/UI Designer",
    company: "Apple",
    image: "/James.jpg",
    rating: 4.9,
    reviews: 112,
    expertise: ["UI Design", "User Research", "Design Systems"],
    experience: "10 years",
    price: "$70",
    availability: "Next available: Monday",
    location: "Cupertino, CA (Remote available)",
    education: "BFA Design, Rhode Island School of Design",
    bio: "Design leader with experience at Apple and Airbnb. I help designers improve their portfolios, prepare for interviews, and develop the skills needed to create exceptional user experiences. My mentees have gone on to work at top tech companies and design agencies.",
    achievements: [
      "Led design for multiple Apple products",
      "Created design system used by 200+ designers",
      "Won multiple design awards",
      "Speaker at design conferences globally",
    ],
  },
  {
    id: 5,
    name: "David Rodriguez",
    role: "Engineering Manager",
    company: "Microsoft",
    image: "/David.jpg",
    rating: 4.8,
    reviews: 76,
    expertise: ["Engineering Leadership", "Career Development", "System Architecture"],
    experience: "15 years",
    price: "$85",
    availability: "Next available: Wednesday",
    location: "Redmond, WA (Remote available)",
    education: "M.S. Computer Science, MIT",
    bio: "Engineering leader with experience managing large teams at Microsoft and Facebook. I help engineers transition into leadership roles, improve their technical decision-making, and develop the soft skills needed to advance their careers.",
    achievements: [
      "Managed engineering org of 50+ engineers",
      "Led migration of legacy systems to microservices",
      "Improved team productivity by 40%",
      "Developed leadership training program",
    ],
  },
  {
    id: 6,
    name: "Emily Zhang",
    role: "Frontend Developer",
    company: "Airbnb",
    image: "/Emily.jpg",
    rating: 4.7,
    reviews: 65,
    expertise: ["React", "CSS/SASS", "JavaScript"],
    experience: "7 years",
    price: "$55",
    availability: "Next available: Today",
    location: "San Francisco, CA (Remote only)",
    education: "B.S. Computer Science, UC San Diego",
    bio: "Frontend developer specializing in creating beautiful, responsive web applications. I help junior developers improve their frontend skills, prepare for technical interviews, and build impressive portfolio projects that stand out to employers.",
    achievements: [
      "Rebuilt Airbnb's frontend architecture",
      "Open source contributor to popular UI libraries",
      "Created frontend course with 10,000+ students",
      "Speaker at CSS Conf 2021",
    ],
  },
]

// Sample session types
const sessionTypes = [
  {
    id: 1,
    title: "Career Guidance",
    description: "Get personalized advice on career paths and growth opportunities",
    icon: <Briefcase className="h-5 w-5 text-blue-400" />,
  },
  {
    id: 2,
    title: "Resume Review",
    description: "Receive feedback on your resume from industry professionals",
    icon: <FileText className="h-5 w-5 text-green-400" />,
  },
  {
    id: 3,
    title: "Mock Interview",
    description: "Practice with real interview questions and get expert feedback",
    icon: <Users className="h-5 w-5 text-purple-400" />,
  },
  {
    id: 4,
    title: "Portfolio Review",
    description: "Get constructive feedback on your portfolio projects",
    icon: <Folder className="h-5 w-5 text-amber-400" />,
  },
  {
    id: 5,
    title: "Skill Development",
    description: "Learn specific skills and technologies from experts",
    icon: <Code className="h-5 w-5 text-red-400" />,
  },
]

// Sample upcoming sessions
const upcomingSessions = [
  {
    id: 1,
    mentorName: "Dr. Sarah Johnson",
    mentorRole: "Senior Software Engineer at Google",
    mentorImage: "/Sarah.jpg",
    date: "Tomorrow",
    time: "10:00 AM - 11:00 AM",
    type: "Mock Interview",
    status: "confirmed",
  },
  {
    id: 2,
    mentorName: "Michael Chen",
    mentorRole: "Product Manager at Amazon",
    mentorImage: "/Michael.jpg",
    date: "May 15, 2023",
    time: "2:00 PM - 3:00 PM",
    type: "Career Guidance",
    status: "pending",
  },
]

// Sample past sessions
const pastSessions = [
  {
    id: 1,
    mentorName: "Emily Zhang",
    mentorRole: "Frontend Developer at Airbnb",
    mentorImage: "/Emily.jpg",
    date: "April 28, 2023",
    time: "11:00 AM - 12:00 PM",
    type: "Portfolio Review",
    status: "completed",
    rating: 5,
  },
  {
    id: 2,
    mentorName: "David Rodriguez",
    mentorRole: "Engineering Manager at Microsoft",
    mentorImage: "/David.jpg",
    date: "April 15, 2023",
    time: "3:00 PM - 4:00 PM",
    type: "Career Guidance",
    status: "completed",
    rating: 4,
  },
]

// Sample resources
const mentorshipResources = [
  {
    id: 1,
    title: "How to Get the Most Out of Mentorship",
    type: "Guide",
    image: "/Sarah.jpg",
    description: "Learn how to prepare for mentorship sessions and maximize their value",
  },
  {
    id: 2,
    title: "Questions to Ask Your Mentor",
    type: "Checklist",
    image: "/David.jpg",
    description: "A comprehensive list of questions to help guide your mentorship conversations",
  },
  {
    id: 3,
    title: "Setting Career Goals with Your Mentor",
    type: "Workshop",
    image: "/Micheal.jpg",
    description: "A structured approach to defining and achieving your career objectives",
  },
]

// Helper components
function FileText(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
      <line x1="10" x2="8" y1="9" y2="9" />
    </svg>
  )
}

function Folder(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
    </svg>
  )
}

function Code(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

export default function MentorConnectContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedMentor, setSelectedMentor] = useState<any>(null)
  const [selectedSessionType, setSelectedSessionType] = useState<string | null>(null)
  const [bookingStep, setBookingStep] = useState(1)

  // Filter mentors based on search query and selected expertise
  const filteredMentors = mentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.company.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesExpertise =
      selectedExpertise.length === 0 || mentor.expertise.some((skill) => selectedExpertise.includes(skill))

    return matchesSearch && matchesExpertise
  })

  // All unique expertise areas from mentors
  const allExpertiseAreas = Array.from(new Set(mentors.flatMap((mentor) => mentor.expertise)))

  // Toggle expertise filter
  const toggleExpertise = (expertise: string) => {
    if (selectedExpertise.includes(expertise)) {
      setSelectedExpertise(selectedExpertise.filter((item) => item !== expertise))
    } else {
      setSelectedExpertise([...selectedExpertise, expertise])
    }
  }

  // Handle mentor selection
  const handleMentorSelect = (mentor: any) => {
    setSelectedMentor(mentor)
    setBookingStep(1)
  }

  // Reset booking flow
  const resetBooking = () => {
    setSelectedMentor(null)
    setSelectedSessionType(null)
    setSelectedDate(undefined)
    setBookingStep(1)
  }

  return (
    <Tabs defaultValue="find-mentors" className="w-full">
      <TabsList className="grid grid-cols-4 mb-8">
        <TabsTrigger value="find-mentors">Find Mentors</TabsTrigger>
        <TabsTrigger value="my-sessions">My Sessions</TabsTrigger>
        <TabsTrigger value="resources">Resources</TabsTrigger>
        <TabsTrigger value="become-mentor">Become a Mentor</TabsTrigger>
      </TabsList>

      {/* Find Mentors Tab */}
      <TabsContent value="find-mentors">
        <div className="space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search by name, role, or company..."
                className="pl-10 bg-gray-800 border-gray-700 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="bg-gray-800 border-gray-700 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter by Expertise
                  {selectedExpertise.length > 0 && (
                    <Badge className="ml-2 bg-blue-600" variant="secondary">
                      {selectedExpertise.length}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-gray-800 border-gray-700 text-white">
                <div className="space-y-4">
                  <h4 className="font-medium">Expertise Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {allExpertiseAreas.map((expertise) => (
                      <Badge
                        key={expertise}
                        variant={selectedExpertise.includes(expertise) ? "default" : "outline"}
                        className={`cursor-pointer ${
                          selectedExpertise.includes(expertise)
                            ? "bg-blue-600 hover:bg-blue-700"
                            : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                        }`}
                        onClick={() => toggleExpertise(expertise)}
                      >
                        {expertise}
                      </Badge>
                    ))}
                  </div>
                  {selectedExpertise.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedExpertise([])}
                      className="text-gray-400 hover:text-white"
                    >
                      Clear all filters
                    </Button>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Session Types */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {sessionTypes.map((type) => (
              <Card
                key={type.id}
                className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all cursor-pointer"
              >
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center mb-3">
                    {type.icon}
                  </div>
                  <h3 className="font-medium text-white mb-1">{type.title}</h3>
                  <p className="text-xs text-gray-400">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mentors List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.length > 0 ? (
              filteredMentors.map((mentor) => (
                <Card key={mentor.id} className="bg-gray-800 border-gray-700 overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative h-40 bg-gradient-to-r from-gray-700 to-gray-800">
                      <div className="absolute bottom-0 left-0 w-full p-4 flex items-end">
                        <div className="h-20 w-20 rounded-full border-4 border-gray-800 overflow-hidden bg-gray-700 mr-3">
                          <Image
                            src={mentor.image || "/placeholder.svg"}
                            alt={mentor.name}
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-white">{mentor.name}</h3>
                          <p className="text-sm text-gray-300">
                            {mentor.role} at {mentor.company}
                          </p>
                          <div className="flex items-center mt-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-white ml-1">{mentor.rating}</span>
                            <span className="text-xs text-gray-400 ml-1">({mentor.reviews} reviews)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 pb-3">
                    <div className="flex items-center text-sm text-gray-400 mb-3">
                      <Briefcase className="h-4 w-4 mr-2" />
                      <span>{mentor.experience} experience</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-400 mb-3">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{mentor.availability}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {mentor.expertise.map((skill, index) => (
                        <Badge key={index} variant="outline" className="bg-gray-700 text-gray-300">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center border-t border-gray-700 pt-3">
                    <div className="text-lg font-bold text-white">
                      {mentor.price}
                      <span className="text-sm text-gray-400">/hour</span>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button onClick={() => handleMentorSelect(mentor)} className="bg-blue-600 hover:bg-blue-700">
                          View Profile
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-4xl">
                        {selectedMentor && (
                          <>
                            {/* Mentor Profile View */}
                            {bookingStep === 1 && (
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Left Column - Mentor Info */}
                                <div className="md:col-span-1 space-y-4">
                                  <div className="flex flex-col items-center text-center">
                                    <div className="h-32 w-32 rounded-full overflow-hidden bg-gray-700 mb-3">
                                      <Image
                                        src={selectedMentor.image || "/placeholder.svg"}
                                        alt={selectedMentor.name}
                                        width={128}
                                        height={128}
                                        className="object-cover"
                                      />
                                    </div>
                                    <h2 className="text-xl font-bold text-white">{selectedMentor.name}</h2>
                                    <p className="text-gray-300">
                                      {selectedMentor.role} at {selectedMentor.company}
                                    </p>
                                    <div className="flex items-center mt-1">
                                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                      <span className="text-sm text-white ml-1">{selectedMentor.rating}</span>
                                      <span className="text-xs text-gray-400 ml-1">
                                        ({selectedMentor.reviews} reviews)
                                      </span>
                                    </div>
                                  </div>

                                  <div className="space-y-3 bg-gray-800 p-4 rounded-lg">
                                    <div className="flex items-center text-sm">
                                      <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                                      <span className="text-gray-300">{selectedMentor.location}</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <Briefcase className="h-4 w-4 text-gray-400 mr-2" />
                                      <span className="text-gray-300">{selectedMentor.experience} experience</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <GraduationCap className="h-4 w-4 text-gray-400 mr-2" />
                                      <span className="text-gray-300">{selectedMentor.education}</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                                      <span className="text-gray-300">{selectedMentor.availability}</span>
                                    </div>
                                  </div>

                                  <div>
                                    <h3 className="font-medium text-white mb-2">Expertise</h3>
                                    <div className="flex flex-wrap gap-2">
                                      {selectedMentor.expertise.map((skill: string, index: number) => (
                                        <Badge
                                          key={index}
                                          className="bg-blue-900/30 text-blue-300 hover:bg-blue-900/50"
                                        >
                                          {skill}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <Link href="/mentor-connect/meeting">
                                    <Button className="bg-blue-600 hover:bg-blue-700">Join Mentor Meeting</Button>
                                  </Link>
                                </div>

                                {/* Right Column - Bio, Achievements, Book */}
                                <div className="md:col-span-2 space-y-6">
                                  <div>
                                    <h3 className="text-lg font-medium text-white mb-2">About</h3>
                                    <p className="text-gray-300">{selectedMentor.bio}</p>
                                  </div>

                                  <div>
                                    <h3 className="text-lg font-medium text-white mb-2">Key Achievements</h3>
                                    <ul className="space-y-2">
                                      {selectedMentor.achievements.map((achievement: string, index: number) => (
                                        <li key={index} className="flex items-start">
                                          <Award className="h-5 w-5 text-yellow-400 mr-2 mt-0.5" />
                                          <span className="text-gray-300">{achievement}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div className="bg-gray-800 p-4 rounded-lg">
                                    <h3 className="text-lg font-medium text-white mb-3">Book a Session</h3>
                                    <div className="flex items-center justify-between mb-4">
                                      <div className="text-xl font-bold text-white">
                                        {selectedMentor.price}
                                        <span className="text-sm text-gray-400">/hour</span>
                                      </div>
                                      <Button
                                        onClick={() => setBookingStep(2)}
                                        className="bg-blue-600 hover:bg-blue-700"
                                      >
                                        Book Now
                                      </Button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                      <div className="flex items-center text-sm text-gray-300">
                                        <MessageSquare className="h-4 w-4 text-blue-400 mr-1" />
                                        <span>Chat</span>
                                      </div>
                                      <div className="flex items-center text-sm text-gray-300">
                                        <Video className="h-4 w-4 text-green-400 mr-1" />
                                        <span>Video Call</span>
                                      </div>
                                      <div className="flex items-center text-sm text-gray-300">
                                        <CalendarCheck className="h-4 w-4 text-purple-400 mr-1" />
                                        <span>Flexible Scheduling</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div>
                                    <h3 className="text-lg font-medium text-white mb-2">Reviews</h3>
                                    <div className="space-y-4">
                                      <div className="bg-gray-800 p-3 rounded-lg">
                                        <div className="flex justify-between items-start mb-2">
                                          <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-gray-700 mr-2"></div>
                                            <div>
                                              <h4 className="font-medium text-white">Alex Thompson</h4>
                                              <div className="flex">
                                                {[...Array(5)].map((_, i) => (
                                                  <Star key={i} className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                                                ))}
                                              </div>
                                            </div>
                                          </div>
                                          <span className="text-xs text-gray-400">2 weeks ago</span>
                                        </div>
                                        <p className="text-sm text-gray-300">
                                          Sarah was incredibly helpful in preparing me for my technical interviews. Her
                                          insights into system design and architecture were invaluable. She provided
                                          practical advice that I couldn't find in any course or book. I landed my dream
                                          job at a FAANG company thanks to her mentorship!
                                        </p>
                                      </div>
                                      <div className="bg-gray-800 p-3 rounded-lg">
                                        <div className="flex justify-between items-start mb-2">
                                          <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-gray-700 mr-2"></div>
                                            <div>
                                              <h4 className="font-medium text-white">Jamie Rodriguez</h4>
                                              <div className="flex">
                                                {[...Array(4)].map((_, i) => (
                                                  <Star key={i} className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                                                ))}
                                                <Star className="h-3 w-3 text-gray-500" />
                                              </div>
                                            </div>
                                          </div>
                                          <span className="text-xs text-gray-400">1 month ago</span>
                                        </div>
                                        <p className="text-sm text-gray-300">
                                          Great mentor with deep technical knowledge. She helped me understand complex
                                          React concepts and improved my coding practices. Would definitely recommend
                                          for anyone looking to level up their frontend skills.
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Session Type Selection */}
                            {bookingStep === 2 && (
                              <>
                                <DialogHeader>
                                  <DialogTitle className="text-xl text-white">Select Session Type</DialogTitle>
                                  <DialogDescription className="text-gray-400">
                                    Choose the type of mentoring session you'd like to book with {selectedMentor.name}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                                  {sessionTypes.map((type) => (
                                    <Card
                                      key={type.id}
                                      className={`bg-gray-800 border-gray-700 hover:border-blue-500 transition-all cursor-pointer ${
                                        selectedSessionType === type.title ? "border-blue-500 ring-1 ring-blue-500" : ""
                                      }`}
                                      onClick={() => setSelectedSessionType(type.title)}
                                    >
                                      <CardContent className="p-4 flex items-start">
                                        <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center mr-3 flex-shrink-0">
                                          {type.icon}
                                        </div>
                                        <div>
                                          <h3 className="font-medium text-white mb-1">{type.title}</h3>
                                          <p className="text-sm text-gray-400">{type.description}</p>
                                        </div>
                                        {selectedSessionType === type.title && (
                                          <CheckCircle2 className="h-5 w-5 text-blue-500 ml-auto" />
                                        )}
                                      </CardContent>
                                    </Card>
                                  ))}
                                </div>
                                <div className="flex justify-between mt-4">
                                  <Button
                                    variant="outline"
                                    onClick={() => setBookingStep(1)}
                                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                                  >
                                    Back
                                  </Button>
                                  <Button
                                    onClick={() => setBookingStep(3)}
                                    disabled={!selectedSessionType}
                                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700"
                                  >
                                    Continue
                                  </Button>
                                </div>
                              </>
                            )}

                            {/* Schedule Selection */}
                            {bookingStep === 3 && (
                              <>
                                <DialogHeader>
                                  <DialogTitle className="text-xl text-white">Schedule Your Session</DialogTitle>
                                  <DialogDescription className="text-gray-400">
                                    Select a date and time for your {selectedSessionType} session with{" "}
                                    {selectedMentor.name}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                                  <div>
                                    <h3 className="font-medium text-white mb-3">Select Date</h3>
                                    <div className="bg-gray-800 rounded-lg p-3">
                                      <Calendar
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={setSelectedDate}
                                        className="bg-gray-800 text-white"
                                        classNames={{
                                          day_selected: "bg-blue-600 text-white",
                                          day_today: "bg-gray-700 text-white",
                                          day: "text-gray-300 hover:bg-gray-700",
                                          day_disabled: "text-gray-600",
                                          head_cell: "text-gray-400",
                                          nav_button: "text-gray-300 hover:bg-gray-700",
                                          table: "border-gray-700",
                                        }}
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-white mb-3">Select Time</h3>
                                    <div className="bg-gray-800 rounded-lg p-4 h-full">
                                      <p className="text-gray-400 mb-4">
                                        {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Please select a date"}
                                      </p>
                                      {selectedDate ? (
                                        <div className="grid grid-cols-2 gap-2">
                                          {[
                                            "9:00 AM",
                                            "10:00 AM",
                                            "11:00 AM",
                                            "1:00 PM",
                                            "2:00 PM",
                                            "3:00 PM",
                                            "4:00 PM",
                                            "5:00 PM",
                                          ].map((time) => (
                                            <Button
                                              key={time}
                                              variant="outline"
                                              className="border-gray-700 text-white hover:bg-gray-700"
                                            >
                                              {time}
                                            </Button>
                                          ))}
                                        </div>
                                      ) : (
                                        <div className="flex items-center justify-center h-48 text-gray-500">
                                          <CalendarIcon className="h-12 w-12 opacity-20" />
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex justify-between mt-4">
                                  <Button
                                    variant="outline"
                                    onClick={() => setBookingStep(2)}
                                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                                  >
                                    Back
                                  </Button>
                                  <Button
                                    onClick={() => setBookingStep(4)}
                                    disabled={!selectedDate}
                                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700"
                                  >
                                    Continue
                                  </Button>
                                </div>
                              </>
                            )}

                            {/* Confirmation */}
                            {bookingStep === 4 && (
                              <>
                                <DialogHeader>
                                  <DialogTitle className="text-xl text-white">Confirm Your Booking</DialogTitle>
                                  <DialogDescription className="text-gray-400">
                                    Review the details of your mentoring session
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="py-4">
                                  <Card className="bg-gray-800 border-gray-700">
                                    <CardContent className="p-4">
                                      <div className="flex items-center mb-4">
                                        <div className="h-12 w-12 rounded-full overflow-hidden bg-gray-700 mr-3">
                                          <Image
                                            src={selectedMentor.image || "/Priya.jpg"}
                                            alt={selectedMentor.name}
                                            width={48}
                                            height={48}
                                            className="object-cover"
                                          />
                                        </div>
                                        <div>
                                          <h3 className="font-medium text-white">{selectedMentor.name}</h3>
                                          <p className="text-sm text-gray-400">
                                            {selectedMentor.role} at {selectedMentor.company}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="space-y-3 border-t border-gray-700 pt-3">
                                        <div className="flex justify-between">
                                          <span className="text-gray-400">Session Type:</span>
                                          <span className="text-white font-medium">{selectedSessionType}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-400">Date:</span>
                                          <span className="text-white font-medium">
                                            {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Not selected"}
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-400">Time:</span>
                                          <span className="text-white font-medium">10:00 AM - 11:00 AM</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-400">Duration:</span>
                                          <span className="text-white font-medium">1 hour</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-400">Format:</span>
                                          <span className="text-white font-medium">Video Call</span>
                                        </div>
                                      </div>
                                      <div className="border-t border-gray-700 mt-4 pt-4">
                                        <div className="flex justify-between text-lg font-bold">
                                          <span className="text-gray-300">Total:</span>
                                          <span className="text-white">{selectedMentor.price}</span>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                </div>
                                <div className="flex justify-between mt-4">
                                  <Button
                                    variant="outline"
                                    onClick={() => setBookingStep(3)}
                                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                                  >
                                    Back
                                  </Button>
                                  <Button onClick={resetBooking} className="bg-blue-600 hover:bg-blue-700">
                                    Confirm Booking
                                  </Button>
                                </div>
                              </>
                            )}
                          </>
                        )}
                      </DialogContent>
                    </Dialog>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="mx-auto h-20 w-20 rounded-full bg-gray-800 flex items-center justify-center mb-4">
                  <Search className="h-10 w-10 text-gray-600" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">No mentors found</h3>
                <p className="text-gray-400 max-w-md mx-auto">
                  Try adjusting your search criteria or clearing filters to see more results.
                </p>
                {selectedExpertise.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setSelectedExpertise([])}
                    className="mt-4 border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </TabsContent>

      {/* My Sessions Tab */}
      <TabsContent value="my-sessions">
        <div className="space-y-8">
          {/* Upcoming Sessions */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Upcoming Sessions</h2>
            {upcomingSessions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingSessions.map((session) => (
                  <Card key={session.id} className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-start">
                        <div className="h-12 w-12 rounded-full overflow-hidden bg-gray-700 mr-3 flex-shrink-0">
                          <Image
                            src={session.mentorImage || "/Emily.jpg"}
                            alt={session.mentorName}
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-white">{session.mentorName}</h3>
                              <p className="text-sm text-gray-400">{session.mentorRole}</p>
                            </div>
                            <Badge
                              className={
                                session.status === "confirmed"
                                  ? "bg-green-900/30 text-green-400 hover:bg-green-900/50"
                                  : "bg-yellow-900/30 text-yellow-400 hover:bg-yellow-900/50"
                              }
                            >
                              {session.status === "confirmed" ? "Confirmed" : "Pending"}
                            </Badge>
                          </div>
                          <div className="mt-3 space-y-2">
                            <div className="flex items-center text-sm">
                              <CalendarCheck className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-300">{session.date}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-300">{session.time}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FileText className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-300">{session.type}</span>
                            </div>
                          </div>
                          <div className="mt-4 flex space-x-2">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              <Video className="h-4 w-4 mr-1" />
                              Join Call
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-gray-700 text-gray-300 hover:bg-gray-700"
                            >
                              Reschedule
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto h-16 w-16 rounded-full bg-gray-700 flex items-center justify-center mb-4">
                    <Calendar className="h-8 w-8 text-gray-500" />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">No upcoming sessions</h3>
                  <p className="text-gray-400 max-w-md mx-auto mb-4">
                    You don't have any mentoring sessions scheduled. Book a session with a mentor to get started.
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700">Find a Mentor</Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Past Sessions */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Past Sessions</h2>
            {pastSessions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pastSessions.map((session) => (
                  <Card key={session.id} className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-start">
                        <div className="h-12 w-12 rounded-full overflow-hidden bg-gray-700 mr-3 flex-shrink-0">
                          <Image
                            src={session.mentorImage || "/Michael.jpg"}
                            alt={session.mentorName}
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-white">{session.mentorName}</h3>
                              <p className="text-sm text-gray-400">{session.mentorRole}</p>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${i < session.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="mt-3 space-y-2">
                            <div className="flex items-center text-sm">
                              <CalendarCheck className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-300">{session.date}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-300">{session.time}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FileText className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-300">{session.type}</span>
                            </div>
                          </div>
                          <div className="mt-4 flex space-x-2">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              Book Again
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-gray-700 text-gray-300 hover:bg-gray-700"
                            >
                              View Notes
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6 text-center">
                  <p className="text-gray-400">You don't have any past mentoring sessions.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </TabsContent>

      {/* Resources Tab */}
      <TabsContent value="resources">
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Mentorship Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mentorshipResources.map((resource) => (
                <Card key={resource.id} className="bg-gray-800 border-gray-700 overflow-hidden">
                  <div className="relative h-40">
                    <Image
                      src={resource.image || "/placeholder.svg"}
                      alt={resource.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-gray-900/80 text-white">{resource.type}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-white mb-2">{resource.title}</h3>
                    <p className="text-sm text-gray-400 mb-4">{resource.description}</p>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">View Resource</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-4">Mentorship Best Practices</h2>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-3">Before Your Session</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Research your mentor's background and expertise</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Prepare specific questions and topics to discuss</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Set clear goals for what you want to achieve</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Test your equipment if it's a video call</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Be ready 5 minutes before the scheduled time</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-3">During Your Session</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Take notes on key insights and advice</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Ask follow-up questions for clarification</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Share your challenges honestly</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Be respectful of your mentor's time</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                        <span className="text-gray-300">Discuss next steps and action items</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <h3 className="text-lg font-medium text-white mb-3">After Your Session</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-700 p-4 rounded-lg">
                      <h4 className="font-medium text-white mb-2 flex items-center">
                        <ThumbsUp className="h-4 w-4 text-yellow-400 mr-2" />
                        Reflect
                      </h4>
                      <p className="text-sm text-gray-300">
                        Take time to process the advice and insights you received. Consider how they apply to your
                        specific situation.
                      </p>
                    </div>
                    <div className="bg-gray-700 p-4 rounded-lg">
                      <h4 className="font-medium text-white mb-2 flex items-center">
                        <ThumbsUp className="h-4 w-4 text-yellow-400 mr-2" />
                        Act
                      </h4>
                      <p className="text-sm text-gray-300">
                        Implement the advice and recommendations. Create a plan with specific, actionable steps.
                      </p>
                    </div>
                    <div className="bg-gray-700 p-4 rounded-lg">
                      <h4 className="font-medium text-white mb-2 flex items-center">
                        <ThumbsUp className="h-4 w-4 text-yellow-400 mr-2" />
                        Follow Up
                      </h4>
                      <p className="text-sm text-gray-300">
                        Share your progress with your mentor. Express gratitude and maintain the relationship.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </TabsContent>

      {/* Become a Mentor Tab */}
      <TabsContent value="become-mentor">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Become a Mentor</h2>
            <p className="text-gray-300 mb-6">
              Share your expertise and help others grow in their careers. As a mentor, you'll have the opportunity to
              make a meaningful impact while earning additional income.
            </p>

            <div className="space-y-6">
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h3 className="text-lg font-medium text-white mb-3">Why Become a Mentor?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center mr-2 mt-0.5">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <span className="text-gray-300">Share your knowledge and experience with others</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center mr-2 mt-0.5">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <span className="text-gray-300">Earn additional income on your own schedule</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center mr-2 mt-0.5">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <span className="text-gray-300">Build your professional network and reputation</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center mr-2 mt-0.5">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <span className="text-gray-300">Develop your leadership and communication skills</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center mr-2 mt-0.5">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <span className="text-gray-300">Make a meaningful impact on someone's career journey</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h3 className="text-lg font-medium text-white mb-3">How It Works</h3>
                <ol className="space-y-4">
                  <li className="flex">
                    <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold mr-3 flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Apply to become a mentor</h4>
                      <p className="text-sm text-gray-400">
                        Complete your profile with your expertise, experience, and availability
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold mr-3 flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Get approved and set your rates</h4>
                      <p className="text-sm text-gray-400">
                        Our team will review your application and approve qualified mentors
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold mr-3 flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Connect with mentees</h4>
                      <p className="text-sm text-gray-400">
                        Mentees will book sessions based on your expertise and availability
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold mr-3 flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Conduct mentoring sessions</h4>
                      <p className="text-sm text-gray-400">Host sessions via video call, chat, or in-person meetings</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold mr-3 flex-shrink-0">
                      5
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Get paid and grow your reputation</h4>
                      <p className="text-sm text-gray-400">
                        Receive payments and build your profile with positive reviews
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div>
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-white">Mentor Application</CardTitle>
                <CardDescription className="text-gray-400">
                  Fill out the form below to apply as a mentor
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">First Name</label>
                    <Input className="bg-gray-700 border-gray-600 text-white" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Last Name</label>
                    <Input className="bg-gray-700 border-gray-600 text-white" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email</label>
                  <Input
                    className="bg-gray-700 border-gray-600 text-white"
                    type="email"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Current Role</label>
                  <Input className="bg-gray-700 border-gray-600 text-white" placeholder="Senior Software Engineer" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Company</label>
                  <Input className="bg-gray-700 border-gray-600 text-white" placeholder="Google" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Years of Experience</label>
                  <Input className="bg-gray-700 border-gray-600 text-white" type="number" placeholder="5" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Areas of Expertise (select all that apply)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Web Development",
                      "Mobile Development",
                      "Data Science",
                      "UX/UI Design",
                      "Product Management",
                      "DevOps",
                      "Cloud Computing",
                      "Cybersecurity",
                    ].map((area) => (
                      <div key={area} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={area}
                          className="rounded bg-gray-700 border-gray-600 text-blue-600"
                        />
                        <label htmlFor={area} className="text-sm text-gray-300">
                          {area}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Tell us about yourself and why you want to be a mentor
                  </label>
                  <textarea
                    className="w-full h-32 rounded-md bg-gray-700 border-gray-600 text-white p-2"
                    placeholder="Share your experience, what you can offer mentees, and why you're interested in mentoring..."
                  ></textarea>
                </div>

                <div className="pt-4">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Submit Application</Button>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 bg-blue-900/20 p-4 rounded-lg border border-blue-900/30">
              <h3 className="font-medium text-white mb-2">Mentor Success Stories</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-gray-700 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-gray-300">
                      "Being a mentor has been incredibly rewarding. I've helped over 50 developers advance their
                      careers while sharpening my own leadership skills."
                    </p>
                    <p className="text-xs text-blue-400 mt-1">- David Chen, Senior Engineer at Microsoft</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-gray-700 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-gray-300">
                      "Mentoring has expanded my network and given me a new perspective on my own work. Plus, the extra
                      income has been a nice bonus!"
                    </p>
                    <p className="text-xs text-blue-400 mt-1">- Sarah Johnson, Product Manager at Amazon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
