"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  CheckCircle,
  Clock,
  Code,
  FileText,
  MessageSquare,
  Video,
  Briefcase,
  Brain,
  Lightbulb,
  Users,
  Mic,
  Star,
  Play,
  Download,
  ExternalLink,
  X,
  CheckSquare,
  Bookmark,
  Share2,
  PenTool,
} from "lucide-react"
import VideoPlayer from "./video-player"

// Sample interview questions by category
const interviewQuestions = {
  behavioral: [
    {
      id: "b1",
      question: "Tell me about a time when you faced a challenging situation at work and how you handled it.",
      tips: [
        "Use the STAR method: Situation, Task, Action, Result",
        "Be specific about your role in resolving the situation",
        "Highlight the skills you demonstrated (problem-solving, communication, etc.)",
        "Quantify the results if possible",
      ],
      example:
        "In my previous role as a project manager, we faced a critical deadline when two team members unexpectedly left the company. I immediately reorganized the team's responsibilities, prioritized the most critical deliverables, and worked extra hours to ensure knowledge transfer. I also communicated transparently with stakeholders to manage expectations. As a result, we delivered the project only 2 days behind schedule instead of the projected 2 weeks, and the client expressed appreciation for our handling of the situation.",
    },
    {
      id: "b2",
      question: "Describe a situation where you had to work with a difficult team member or colleague.",
      tips: [
        "Focus on the situation, not criticizing the person",
        "Emphasize your communication and conflict resolution skills",
        "Show empathy and understanding of different perspectives",
        "Highlight the positive outcome or learning experience",
      ],
      example:
        "I once worked with a colleague who had a very different communication style than mine. They preferred direct, brief interactions while I tend to provide more context. This led to some misunderstandings early in our collaboration. I recognized the issue and scheduled a one-on-one meeting to discuss our working styles. I adapted my approach when communicating with them, being more concise and to-the-point. We eventually developed a strong working relationship and successfully completed a major project together that received recognition from senior management.",
    },
    {
      id: "b3",
      question: "Give an example of a time when you had to make a difficult decision.",
      tips: [
        "Explain your decision-making process",
        "Discuss how you evaluated different options",
        "Show that you considered the impact on all stakeholders",
        "Reflect on what you learned from the experience",
      ],
      example:
        "As a team lead, I had to decide whether to delay a product launch to fix newly discovered bugs or proceed with the launch as scheduled. I gathered data on the severity of the bugs, consulted with QA and development teams, and analyzed the potential impact on users and business goals. After careful consideration, I decided to delay the launch by one week to address the critical issues. This decision initially disappointed some stakeholders, but ultimately resulted in a more successful launch with positive user feedback and fewer support tickets than previous releases.",
    },
    {
      id: "b4",
      question: "Tell me about a time when you failed at something and what you learned from it.",
      tips: [
        "Be honest about the failure",
        "Take responsibility without making excuses",
        "Focus on the lessons learned and how you've grown",
        "Explain how you've applied these lessons since then",
      ],
      example:
        "Early in my career, I underestimated the complexity of a website migration project and provided an overly optimistic timeline to stakeholders. When we missed the deadline, it affected multiple teams and created frustration. I learned the importance of thorough planning, building in buffer time for unexpected issues, and communicating proactively when challenges arise. Since then, I've developed a more structured approach to project estimation, including consulting with technical experts and analyzing similar past projects. In my last three projects, we've delivered on or ahead of schedule.",
    },
    {
      id: "b5",
      question: "How do you handle working under pressure or with tight deadlines?",
      tips: [
        "Describe your specific strategies for managing stress",
        "Emphasize your organizational and prioritization skills",
        "Include an example that demonstrates your ability to perform under pressure",
        "Show that you can maintain quality while meeting deadlines",
      ],
      example:
        "I thrive in fast-paced environments by maintaining strong organizational systems and clear priorities. For example, when our team was tasked with implementing a new CRM system in half the usual time due to business requirements, I created a detailed project plan with daily milestones. I identified tasks that could be done in parallel, negotiated for additional resources where needed, and held brief daily stand-ups to quickly address blockers. I also made sure to schedule short breaks to maintain focus and prevent burnout. We successfully launched the system on time with all critical features functioning properly.",
    },
  ],
  technical: [
    {
      id: "t1",
      question: "Explain the difference between REST and GraphQL APIs.",
      tips: [
        "Start with a clear definition of both technologies",
        "Compare key aspects like data fetching, endpoints, and caching",
        "Discuss appropriate use cases for each",
        "Mention your experience working with either or both",
      ],
      example:
        "REST APIs use multiple endpoints for different resources and typically return fixed data structures, while GraphQL uses a single endpoint and allows clients to request exactly the data they need. REST follows a resource-oriented approach with HTTP methods defining operations, while GraphQL uses a query language with resolvers to fulfill data requirements. REST excels in simple CRUD operations and benefits from built-in HTTP caching, while GraphQL shines in complex applications with varying data requirements and reduces over-fetching. In my experience building a dashboard application, we switched from REST to GraphQL and reduced our frontend data fetching code by 40% while improving performance by eliminating unnecessary data transfers.",
    },
    {
      id: "t2",
      question: "How would you optimize a website's performance?",
      tips: [
        "Address both frontend and backend optimizations",
        "Mention specific techniques and tools",
        "Explain the impact of each optimization",
        "Describe your process for identifying performance issues",
      ],
      example:
        "To optimize website performance, I'd first establish metrics and benchmarks using tools like Lighthouse or WebPageTest. For frontend optimization, I'd implement code splitting to reduce initial load time, optimize images using modern formats like WebP, leverage browser caching with appropriate headers, and minimize render-blocking resources. On the backend, I'd implement efficient database queries with proper indexing, utilize CDNs for static content delivery, consider caching strategies with Redis or similar technologies, and ensure server responses are compressed. In a recent project, these techniques helped reduce our page load time from 4.2s to 1.8s, significantly improving user experience and conversion rates.",
    },
    {
      id: "t3",
      question: "Describe your experience with CI/CD pipelines.",
      tips: [
        "Explain what CI/CD is and why it's important",
        "Mention specific tools you've worked with",
        "Describe your role in implementing or maintaining CI/CD",
        "Share a specific improvement you made to a CI/CD process",
      ],
      example:
        "I've worked extensively with CI/CD pipelines using GitHub Actions and Jenkins. In my previous role, I led the implementation of a comprehensive CI/CD pipeline that automated our testing, building, and deployment processes. The pipeline included automated unit and integration tests, code quality checks with SonarQube, security scanning with Snyk, and automated deployments to staging and production environments. I implemented a feature flag system that allowed us to deploy code to production without immediately enabling new features. This reduced our deployment time from several hours to under 30 minutes and decreased production bugs by approximately 60% by catching issues earlier in the development cycle.",
    },
    {
      id: "t4",
      question: "How do you ensure your code is secure?",
      tips: [
        "Discuss security as a process, not just a set of practices",
        "Mention specific security vulnerabilities and how to prevent them",
        "Include both coding practices and broader security measures",
        "Emphasize the importance of staying updated on security trends",
      ],
      example:
        "I approach security as an integral part of the development process, not an afterthought. I follow secure coding practices like input validation, parameterized queries to prevent SQL injection, proper authentication and authorization checks, and encryption of sensitive data. I use static code analysis tools like ESLint with security plugins to catch potential vulnerabilities during development. I also stay informed about common vulnerabilities through resources like OWASP Top 10 and security bulletins for the technologies I use. In my team, I implemented regular security reviews and encouraged a culture where security concerns could be raised without judgment. We also conducted periodic penetration testing to identify potential weaknesses in our systems.",
    },
    {
      id: "t5",
      question: "Explain how you would design a scalable microservices architecture.",
      tips: [
        "Discuss key principles of microservices design",
        "Address challenges like service discovery, communication, and data consistency",
        "Mention specific technologies you would use",
        "Include considerations for monitoring and observability",
      ],
      example:
        "When designing a scalable microservices architecture, I start by identifying bounded contexts to determine service boundaries based on business capabilities. I implement an API gateway as a single entry point for clients, with service discovery using tools like Consul or Kubernetes. For inter-service communication, I prefer a combination of synchronous REST/gRPC for query operations and asynchronous message queues like Kafka for events to maintain loose coupling. I address data consistency challenges using the Saga pattern for distributed transactions. For deployment, I use containerization with Docker and orchestration with Kubernetes to enable independent scaling of services. I emphasize observability by implementing distributed tracing with Jaeger, metrics collection with Prometheus, and centralized logging with the ELK stack to quickly identify and resolve issues in the distributed system.",
    },
  ],
  situational: [
    {
      id: "s1",
      question:
        "How would you handle a situation where you're assigned more work than you can complete by the deadline?",
      tips: [
        "Emphasize communication and transparency",
        "Show your prioritization skills",
        "Demonstrate problem-solving and initiative",
        "Balance team needs with realistic expectations",
      ],
      example:
        "If I found myself with more work than could be completed by the deadline, I would first assess all tasks and categorize them by urgency and importance. I'd then schedule a meeting with my manager to discuss the situation, presenting the current workload, my assessment, and a proposed solution. This might include suggesting which tasks could be deprioritized, delegated, or have extended deadlines. I'd also identify if there are process improvements or resources that could help address the bottleneck. In a previous role, I faced this situation during a product launch and worked with my manager to identify three tasks that could be moved to the next sprint and one that could be assigned to another team member with relevant expertise. This transparent approach was appreciated and allowed us to successfully deliver the highest-priority features on time.",
    },
    {
      id: "s2",
      question: "What would you do if you disagreed with a decision made by your manager?",
      tips: [
        "Show respect for authority while demonstrating critical thinking",
        "Focus on constructive, solution-oriented approaches",
        "Emphasize the importance of understanding different perspectives",
        "Show that you can disagree professionally and support team decisions",
      ],
      example:
        "If I disagreed with a manager's decision, I would first ensure I fully understood the reasoning behind it by asking clarifying questions in a private setting. I would then respectfully express my concerns, focusing on business impact rather than personal preferences, and provide data or examples to support my perspective. I would also offer alternative solutions that might address both my concerns and the original goals. However, I recognize that managers often have additional context that may not be visible to me. Once a final decision is made, even if it differs from my recommendation, I would fully support its implementation. In a previous role, I disagreed with a technical approach chosen for a project, but after expressing my concerns and having them considered, I committed to making the chosen approach successful, which ultimately led to a positive outcome.",
    },
    {
      id: "s3",
      question: "How would you handle a situation where you notice a colleague is struggling with their workload?",
      tips: [
        "Show empathy and awareness of team dynamics",
        "Demonstrate collaborative problem-solving",
        "Balance helping others with respecting boundaries",
        "Highlight communication and leadership skills",
      ],
      example:
        "If I noticed a colleague struggling with their workload, I would first approach them privately to check in, expressing that I've noticed they seem to have a lot on their plate and asking if there's any way I could help. If they're open to assistance, I might offer to pair on complex tasks, share knowledge that could help them work more efficiently, or take on a specific task if my workload permits. If the issue seems systemic rather than temporary, I might suggest discussing workload distribution in the next team meeting or bringing it to our manager's attention, with their permission. In my previous team, I noticed a new colleague struggling with our deployment process, so I created documentation and walked them through it, which not only helped them but became a resource for the entire team.",
    },
    {
      id: "s4",
      question: "Describe how you would handle receiving critical feedback on your work.",
      tips: [
        "Show that you value feedback as an opportunity for growth",
        "Demonstrate emotional intelligence and self-awareness",
        "Explain your process for implementing feedback",
        "Give an example of how feedback has helped you improve",
      ],
      example:
        "I view critical feedback as valuable for professional growth. When receiving feedback, I first listen actively without becoming defensive, asking clarifying questions to ensure I understand the specific concerns. I thank the person for their feedback, then take time to reflect on it objectively. I develop an action plan with concrete steps to address the feedback and follow up with the person who provided it to share my plan and get additional input if needed. For example, I once received feedback that my technical documentation lacked sufficient context for new team members. I acknowledged this blind spot, studied documentation best practices, and created a new template that included background information and examples. My subsequent documentation received positive feedback, and my manager noted the improvement in our next performance review.",
    },
    {
      id: "s5",
      question: "How would you approach a project with unclear requirements?",
      tips: [
        "Emphasize your requirements gathering and clarification skills",
        "Show how you balance moving forward with getting clarity",
        "Demonstrate stakeholder management abilities",
        "Highlight your adaptability and problem-solving approach",
      ],
      example:
        "When facing a project with unclear requirements, I start by identifying key stakeholders and scheduling a workshop or meeting to align on the project's goals, success criteria, and constraints. I use techniques like user stories, process mapping, or prototype sketches to make abstract concepts concrete and facilitate discussion. I document the outcomes and share them for validation, highlighting any assumptions or open questions. If complete clarity isn't possible upfront, I propose an iterative approach with regular checkpoints for feedback and adjustment. In a recent project with ambiguous requirements, I created a simple prototype after initial discussions, which helped stakeholders visualize the solution and provide more specific feedback. This approach allowed us to clarify requirements progressively while making steady progress, ultimately delivering a solution that exceeded expectations.",
    },
  ],
}

// Sample video resources
const videoResources = [
  {
    id: "v1",
    title: "Mastering Behavioral Interviews",
    duration: "28:45",
    thumbnail: "/Emily.jpg",
    description:
      "Learn how to effectively answer behavioral questions using the STAR method and showcase your soft skills.",
    instructor: "Dr. Emily Chen",
    rating: 4.8,
    views: 15243,
    url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  },
  {
    id: "v2",
    title: "Technical Interview Strategies",
    duration: "34:12",
    thumbnail: "/Jordan.jpg",
    description:
      "Strategies for solving technical problems, explaining your thought process, and handling coding challenges.",
    instructor: "Mark Johnson",
    rating: 4.9,
    views: 23567,
    url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  },
  {
    id: "v3",
    title: "Body Language and Interview Presence",
    duration: "22:30",
    thumbnail: "/Sophia.jpg",
    description:
      "How to project confidence through body language, voice modulation, and professional presence in interviews.",
    instructor: "Sophia Williams",
    rating: 4.7,
    views: 18921,
    url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  },
  {
    id: "v4",
    title: "Negotiating Job Offers",
    duration: "31:18",
    thumbnail: "/Robert.jpg",
    description: "Techniques for effectively negotiating salary, benefits, and other aspects of your job offer.",
    instructor: "Robert Garcia",
    rating: 4.9,
    views: 20145,
    url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  },
]

// Sample mock interview scenarios
const mockInterviews = [
  {
    id: "mi1",
    title: "Junior Web Developer Interview",
    description:
      "Practice a realistic interview for a junior web developer position, covering HTML, CSS, JavaScript, and basic web concepts.",
    duration: "30 min",
    difficulty: "Beginner",
    questions: 12,
    skills: ["HTML/CSS", "JavaScript", "React", "Web Fundamentals"],
  },
  {
    id: "mi2",
    title: "Full Stack Developer Interview",
    description:
      "Comprehensive interview simulation for full stack roles, including frontend, backend, database, and system design questions.",
    duration: "45 min",
    difficulty: "Intermediate",
    questions: 18,
    skills: ["React", "Node.js", "SQL", "System Design", "API Development"],
  },
  {
    id: "mi3",
    title: "Data Scientist Technical Interview",
    description:
      "Technical interview focusing on statistics, machine learning algorithms, data manipulation, and analytical problem-solving.",
    duration: "40 min",
    difficulty: "Advanced",
    questions: 15,
    skills: ["Python", "Statistics", "Machine Learning", "Data Analysis"],
  },
  {
    id: "mi4",
    title: "Product Manager Behavioral Interview",
    description:
      "Behavioral and situational interview for product management roles, focusing on leadership, strategy, and execution.",
    duration: "35 min",
    difficulty: "Intermediate",
    questions: 14,
    skills: ["Product Strategy", "User Research", "Roadmapping", "Stakeholder Management"],
  },
]

// Sample industry guides
const industryGuides = [
  {
    id: "ig1",
    title: "Tech Industry Interview Guide",
    description: "Comprehensive guide to interviewing at technology companies, from startups to FAANG corporations.",
    pages: 42,
    lastUpdated: "June 2023",
    topics: ["Technical Assessments", "System Design", "Cultural Fit", "Compensation Trends"],
  },
  {
    id: "ig2",
    title: "Healthcare Sector Interview Preparation",
    description:
      "Specialized guide for healthcare technology and services roles, including compliance and domain knowledge expectations.",
    pages: 38,
    lastUpdated: "August 2023",
    topics: ["HIPAA Compliance", "Healthcare Systems", "Patient-Centered Design", "Medical Terminology"],
  },
  {
    id: "ig3",
    title: "Financial Services Interview Handbook",
    description: "Detailed preparation guide for roles in banking, fintech, and financial services organizations.",
    pages: 45,
    lastUpdated: "July 2023",
    topics: ["Financial Regulations", "Risk Management", "Trading Systems", "Security Protocols"],
  },
  {
    id: "ig4",
    title: "E-commerce and Retail Interview Guide",
    description:
      "Strategies for interviewing in retail technology, e-commerce platforms, and consumer-focused businesses.",
    pages: 36,
    lastUpdated: "September 2023",
    topics: ["Consumer Behavior", "Inventory Systems", "Omnichannel Strategy", "Conversion Optimization"],
  },
]

export default function InterviewPrepContent() {
  const [activeTab, setActiveTab] = useState("questions")
  const [selectedQuestionType, setSelectedQuestionType] = useState("behavioral")
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState<{ id: string; title: string; url: string }>({
    id: "",
    title: "",
    url: "",
  })
  const [isMockInterviewOpen, setIsMockInterviewOpen] = useState(false)
  const [selectedMockInterview, setSelectedMockInterview] = useState<{ id: string; title: string }>({
    id: "",
    title: "",
  })
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [selectedGuide, setSelectedGuide] = useState<{ id: string; title: string }>({ id: "", title: "" })
  const [savedItems, setSavedItems] = useState<string[]>([])

  const handleOpenVideo = (id: string, title: string, url: string) => {
    setSelectedVideo({ id, title, url })
    setIsVideoPlayerOpen(true)
  }

  const handleOpenMockInterview = (id: string, title: string) => {
    setSelectedMockInterview({ id, title })
    setCurrentQuestion(0)
    setIsMockInterviewOpen(true)
  }

  const handleOpenGuide = (id: string, title: string) => {
    setSelectedGuide({ id, title })
    setIsGuideOpen(true)
  }

  const toggleSaveItem = (id: string) => {
    if (savedItems.includes(id)) {
      setSavedItems(savedItems.filter((item) => item !== id))
    } else {
      setSavedItems([...savedItems, id])
    }
  }

  const handleNextQuestion = () => {
    setCurrentQuestion((prev) => prev + 1)
  }

  const handlePrevQuestion = () => {
    setCurrentQuestion((prev) => Math.max(0, prev - 1))
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="shadow-md border-gray-800 bg-gray-900">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Interview Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 border-b border-gray-800">
                <h3 className="font-medium text-white mb-3">Your Progress</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-gray-400">
                      <span>Questions Reviewed</span>
                      <span>24/50</span>
                    </div>
                    <Progress value={48} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-gray-400">
                      <span>Videos Watched</span>
                      <span>3/12</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-gray-400">
                      <span>Mock Interviews</span>
                      <span>1/4</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                </div>
              </div>

              <div className="p-4 border-b border-gray-800">
                <h3 className="font-medium text-white mb-3">Recommended Resources</h3>
                <ul className="space-y-2">
                  <li className="text-sm py-2 px-2 rounded hover:bg-gray-800 cursor-pointer flex items-center gap-2 text-blue-400 transition-colors">
                    <Video className="h-4 w-4" />
                    <span>Technical Interview Strategies</span>
                  </li>
                  <li className="text-sm py-2 px-2 rounded hover:bg-gray-800 cursor-pointer flex items-center gap-2 text-blue-400 transition-colors">
                    <FileText className="h-4 w-4" />
                    <span>Tech Industry Interview Guide</span>
                  </li>
                  <li className="text-sm py-2 px-2 rounded hover:bg-gray-800 cursor-pointer flex items-center gap-2 text-blue-400 transition-colors">
                    <MessageSquare className="h-4 w-4" />
                    <span>Full Stack Developer Mock Interview</span>
                  </li>
                </ul>
              </div>

              <div className="p-4">
                <h3 className="font-medium text-white mb-3">Saved Items</h3>
                {savedItems.length > 0 ? (
                  <ul className="space-y-2">
                    {savedItems.map((id) => {
                      // Find the item in any of the resource arrays
                      const question =
                        interviewQuestions.behavioral.find((q) => q.id === id) ||
                        interviewQuestions.technical.find((q) => q.id === id) ||
                        interviewQuestions.situational.find((q) => q.id === id)
                      const video = videoResources.find((v) => v.id === id)
                      const mockInterview = mockInterviews.find((m) => m.id === id)
                      const guide = industryGuides.find((g) => g.id === id)

                      let icon = <Bookmark className="h-4 w-4" />
                      let title = "Saved Item"

                      if (question) {
                        icon = <MessageSquare className="h-4 w-4" />
                        title =
                          question.question.length > 40 ? question.question.substring(0, 40) + "..." : question.question
                      } else if (video) {
                        icon = <Video className="h-4 w-4" />
                        title = video.title
                      } else if (mockInterview) {
                        icon = <Users className="h-4 w-4" />
                        title = mockInterview.title
                      } else if (guide) {
                        icon = <FileText className="h-4 w-4" />
                        title = guide.title
                      }

                      return (
                        <li
                          key={id}
                          className="text-sm py-2 px-2 rounded hover:bg-gray-800 cursor-pointer flex items-center gap-2 text-gray-300 transition-colors"
                        >
                          {icon}
                          <span>{title}</span>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 italic">
                    No saved items yet. Click the bookmark icon to save resources for later.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card className="shadow-md border-gray-700 bg-gray-900">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-4">
              <Tabs defaultValue="questions" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid grid-cols-4 bg-blue-950/50">
                  <TabsTrigger value="questions" className="data-[state=active]:bg-blue-700">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Questions
                  </TabsTrigger>
                  <TabsTrigger value="videos" className="data-[state=active]:bg-blue-700">
                    <Video className="h-4 w-4 mr-2" />
                    Videos
                  </TabsTrigger>
                  <TabsTrigger value="mock" className="data-[state=active]:bg-blue-700">
                    <Users className="h-4 w-4 mr-2" />
                    Mock Interviews
                  </TabsTrigger>
                  <TabsTrigger value="guides" className="data-[state=active]:bg-blue-700">
                    <FileText className="h-4 w-4 mr-2" />
                    Industry Guides
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>

            <CardContent className="p-6">
              {/* Questions Tab */}
              <TabsContent value="questions" className="mt-0">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-4">Common Interview Questions</h2>
                  <p className="text-gray-300 mb-4">
                    Prepare for your interviews by practicing answers to these frequently asked questions. Each question
                    includes expert tips and example answers to help you craft your own responses.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <Button
                      variant={selectedQuestionType === "behavioral" ? "default" : "outline"}
                      className={
                        selectedQuestionType === "behavioral"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "border-gray-700 text-gray-300 hover:bg-gray-800"
                      }
                      onClick={() => setSelectedQuestionType("behavioral")}
                    >
                      <Brain className="h-4 w-4 mr-2" />
                      Behavioral
                    </Button>
                    <Button
                      variant={selectedQuestionType === "technical" ? "default" : "outline"}
                      className={
                        selectedQuestionType === "technical"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "border-gray-700 text-gray-300 hover:bg-gray-800"
                      }
                      onClick={() => setSelectedQuestionType("technical")}
                    >
                      <Code className="h-4 w-4 mr-2" />
                      Technical
                    </Button>
                    <Button
                      variant={selectedQuestionType === "situational" ? "default" : "outline"}
                      className={
                        selectedQuestionType === "situational"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "border-gray-700 text-gray-300 hover:bg-gray-800"
                      }
                      onClick={() => setSelectedQuestionType("situational")}
                    >
                      <Lightbulb className="h-4 w-4 mr-2" />
                      Situational
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {interviewQuestions[selectedQuestionType as keyof typeof interviewQuestions].map((q) => (
                      <Card key={q.id} className="bg-gray-800 border-gray-700 overflow-hidden">
                        <CardHeader className="bg-gray-800 p-4">
                          <div className="flex justify-between">
                            <CardTitle className="text-white text-lg">{q.question}</CardTitle>
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`h-8 w-8 ${
                                savedItems.includes(q.id) ? "text-yellow-400" : "text-gray-400 hover:text-yellow-400"
                              }`}
                              onClick={() => toggleSaveItem(q.id)}
                            >
                              <Bookmark className={`h-5 w-5 ${savedItems.includes(q.id) ? "fill-yellow-400" : ""}`} />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-0">
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="tips" className="border-t border-gray-700">
                              <AccordionTrigger className="px-4 py-3 hover:bg-gray-700 hover:no-underline">
                                <div className="flex items-center gap-2 text-blue-400">
                                  <Lightbulb className="h-4 w-4" />
                                  <span className="font-medium">Tips for Answering</span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 bg-gray-750">
                                <ul className="space-y-2 text-gray-300">
                                  {q.tips.map((tip, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                                      <span>{tip}</span>
                                    </li>
                                  ))}
                                </ul>
                              </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="example" className="border-t border-gray-700">
                              <AccordionTrigger className="px-4 py-3 hover:bg-gray-700 hover:no-underline">
                                <div className="flex items-center gap-2 text-green-400">
                                  <MessageSquare className="h-4 w-4" />
                                  <span className="font-medium">Example Answer</span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 bg-gray-750">
                                <p className="text-gray-300">{q.example}</p>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                          <div className="p-4 border-t border-gray-700 flex justify-between">
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-700 text-gray-300 hover:bg-gray-700"
                            >
                              <PenTool className="h-4 w-4 mr-2" />
                              Practice Answer
                            </Button>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-gray-400 hover:text-blue-400 hover:bg-gray-700"
                              >
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Videos Tab */}
              <TabsContent value="videos" className="mt-0">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-4">Interview Preparation Videos</h2>
                  <p className="text-gray-300 mb-6">
                    Watch these expert-led videos to learn effective interview techniques, strategies, and tips for
                    making a great impression.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {videoResources.map((video) => (
                      <Card
                        key={video.id}
                        className="bg-gray-800 border-gray-700 overflow-hidden hover:border-blue-500 transition-all cursor-pointer"
                        onClick={() => handleOpenVideo(video.id, video.title, video.url)}
                      >
                        <div className="relative">
                          <img
                            src={video.thumbnail || "/placeholder.svg"}
                            alt={video.title}
                            className="w-full h-[180px] object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                              <Play className="h-4 w-4 mr-2" />
                              Watch Now
                            </Button>
                          </div>
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {video.duration}
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <h3 className="font-medium text-white">{video.title}</h3>
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`h-8 w-8 ${
                                savedItems.includes(video.id)
                                  ? "text-yellow-400"
                                  : "text-gray-400 hover:text-yellow-400"
                              }`}
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleSaveItem(video.id)
                              }}
                            >
                              <Bookmark
                                className={`h-5 w-5 ${savedItems.includes(video.id) ? "fill-yellow-400" : ""}`}
                              />
                            </Button>
                          </div>
                          <p className="text-sm text-gray-400 mt-1">{video.description}</p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="text-sm text-gray-400">
                              <span className="text-blue-400">{video.instructor}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                              <span className="text-sm text-white">{video.rating}</span>
                              <span className="text-xs text-gray-400">({video.views.toLocaleString()} views)</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Mock Interviews Tab */}
              <TabsContent value="mock" className="mt-0">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-4">Mock Interview Simulations</h2>
                  <p className="text-gray-300 mb-6">
                    Practice with these realistic interview simulations to build confidence and improve your
                    performance. Each simulation includes feedback and scoring.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockInterviews.map((interview) => (
                      <Card
                        key={interview.id}
                        className="bg-gray-800 border-gray-700 overflow-hidden hover:border-blue-500 transition-all"
                      >
                        <CardHeader className="p-4 bg-gray-750">
                          <div className="flex justify-between">
                            <CardTitle className="text-white">{interview.title}</CardTitle>
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`h-8 w-8 ${
                                savedItems.includes(interview.id)
                                  ? "text-yellow-400"
                                  : "text-gray-400 hover:text-yellow-400"
                              }`}
                              onClick={() => toggleSaveItem(interview.id)}
                            >
                              <Bookmark
                                className={`h-5 w-5 ${savedItems.includes(interview.id) ? "fill-yellow-400" : ""}`}
                              />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4">
                          <p className="text-gray-300 mb-4">{interview.description}</p>
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            <div className="bg-gray-750 p-2 rounded flex items-center gap-2">
                              <Clock className="h-4 w-4 text-blue-400" />
                              <span className="text-sm text-gray-300">{interview.duration}</span>
                            </div>
                            <div className="bg-gray-750 p-2 rounded flex items-center gap-2">
                              <MessageSquare className="h-4 w-4 text-green-400" />
                              <span className="text-sm text-gray-300">{interview.questions} Questions</span>
                            </div>
                          </div>
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-gray-400 mb-2">Skills Covered:</h4>
                            <div className="flex flex-wrap gap-2">
                              {interview.skills.map((skill, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="bg-blue-900/30 text-blue-400 border-blue-800"
                                >
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <Badge
                              variant="outline"
                              className={
                                interview.difficulty === "Beginner"
                                  ? "bg-green-900/30 text-green-400 border-green-800"
                                  : interview.difficulty === "Intermediate"
                                    ? "bg-yellow-900/30 text-yellow-400 border-yellow-800"
                                    : "bg-red-900/30 text-red-400 border-red-800"
                              }
                            >
                              {interview.difficulty}
                            </Badge>
                            <Button
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={() => handleOpenMockInterview(interview.id, interview.title)}
                            >
                              <Users className="h-4 w-4 mr-2" />
                              Start Interview
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Industry Guides Tab */}
              <TabsContent value="guides" className="mt-0">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-4">Industry-Specific Interview Guides</h2>
                  <p className="text-gray-300 mb-6">
                    Comprehensive guides tailored to specific industries and roles to help you prepare for specialized
                    interview questions and expectations.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {industryGuides.map((guide) => (
                      <Card
                        key={guide.id}
                        className="bg-gray-800 border-gray-700 overflow-hidden hover:border-blue-500 transition-all cursor-pointer"
                        onClick={() => handleOpenGuide(guide.id, guide.title)}
                      >
                        <CardHeader className="p-4 flex flex-row items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className="h-10 w-10 rounded-lg bg-blue-900/30 flex items-center justify-center">
                              <FileText className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                              <CardTitle className="text-white">{guide.title}</CardTitle>
                              <p className="text-xs text-gray-400 mt-1">
                                {guide.pages} pages • Updated {guide.lastUpdated}
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className={`h-8 w-8 ${
                              savedItems.includes(guide.id) ? "text-yellow-400" : "text-gray-400 hover:text-yellow-400"
                            }`}
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleSaveItem(guide.id)
                            }}
                          >
                            <Bookmark className={`h-5 w-5 ${savedItems.includes(guide.id) ? "fill-yellow-400" : ""}`} />
                          </Button>
                        </CardHeader>
                        <CardContent className="p-4">
                          <p className="text-gray-300 mb-4">{guide.description}</p>
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-gray-400 mb-2">Topics Covered:</h4>
                            <div className="flex flex-wrap gap-2">
                              {guide.topics.map((topic, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="bg-purple-900/30 text-purple-400 border-purple-800"
                                >
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <Button
                              variant="outline"
                              className="border-gray-700 text-gray-300 hover:bg-gray-700"
                              onClick={(e) => {
                                e.stopPropagation()
                                // Download functionality would go here
                              }}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Download PDF
                            </Button>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                              <BookOpen className="h-4 w-4 mr-2" />
                              Read Guide
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Video Player Modal */}
      {isVideoPlayerOpen && selectedVideo.id && (
        <VideoPlayer
          isOpen={isVideoPlayerOpen}
          onClose={() => setIsVideoPlayerOpen(false)}
          title={selectedVideo.title}
          videoUrl={selectedVideo.url}
        />
      )}

      {/* Mock Interview Modal */}
      <Dialog open={isMockInterviewOpen} onOpenChange={setIsMockInterviewOpen}>
        <DialogContent className="max-w-4xl h-[80vh] p-0 bg-gray-900 border-gray-800 text-white">
          <DialogHeader className="p-4 border-b border-gray-800 flex flex-row items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-white">
              Mock Interview: {selectedMockInterview.title}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMockInterviewOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </DialogHeader>

          <div className="flex-1 overflow-auto h-full p-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">Question {currentQuestion + 1} of 10</h2>
                  <p className="text-gray-400">You have 3 minutes to answer this question</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevQuestion}
                    disabled={currentQuestion === 0}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextQuestion}
                    disabled={currentQuestion === 9}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Next
                  </Button>
                </div>
              </div>

              <Card className="bg-gray-800 border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  {selectedMockInterview.id === "mi1" && currentQuestion === 0
                    ? "Can you explain how the box model works in CSS?"
                    : selectedMockInterview.id === "mi2" && currentQuestion === 0
                      ? "Describe the architecture of a full-stack application you've built."
                      : selectedMockInterview.id === "mi3" && currentQuestion === 0
                        ? "Explain the difference between supervised and unsupervised learning."
                        : selectedMockInterview.id === "mi4" && currentQuestion === 0
                          ? "Tell me about a time when you had to make a difficult product decision."
                          : "How would you approach debugging a complex issue in production?"}
                </h3>

                <div className="bg-gray-750 p-4 rounded-md mb-6">
                  <h4 className="text-sm font-medium text-blue-400 mb-2">Interviewer Notes:</h4>
                  <p className="text-gray-300 text-sm">
                    {selectedMockInterview.id === "mi1" && currentQuestion === 0
                      ? "Looking for understanding of content, padding, border, and margin. Candidate should explain how these properties affect element sizing and layout."
                      : selectedMockInterview.id === "mi2" && currentQuestion === 0
                        ? "Evaluating system design knowledge. Listen for discussion of frontend, backend, database choices, and how they communicate."
                        : selectedMockInterview.id === "mi3" && currentQuestion === 0
                          ? "Candidate should clearly explain that supervised learning uses labeled data while unsupervised doesn't, and provide examples of algorithms for each."
                          : selectedMockInterview.id === "mi4" && currentQuestion === 0
                            ? "Looking for decision-making process, how they balanced competing priorities, and how they measured success."
                            : "Evaluating troubleshooting approach, use of monitoring tools, and systematic debugging methodology."}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Answer:</label>
                    <textarea
                      className="w-full h-32 bg-gray-750 border border-gray-700 rounded-md p-3 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Type your answer here..."
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-700">
                      <Mic className="h-4 w-4 mr-2" />
                      Record Answer
                    </Button>
                    <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-700">
                      <Video className="h-4 w-4 mr-2" />
                      Video Response
                    </Button>
                  </div>
                </div>
              </Card>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  onClick={() => setIsMockInterviewOpen(false)}
                >
                  Save & Exit
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="border-gray-700 text-gray-300 hover:bg-gray-800 whitespace-nowrap"
                  >
                    Skip Question
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
                    <CheckSquare className="h-4 w-4 mr-2" />
                    Submit Answer
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Industry Guide Modal */}
      <Dialog open={isGuideOpen} onOpenChange={setIsGuideOpen}>
        <DialogContent className="max-w-4xl h-[80vh] p-0 bg-gray-900 border-gray-800 text-white">
          <DialogHeader className="p-4 border-b border-gray-800 flex flex-row items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-white">{selectedGuide.title}</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsGuideOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </DialogHeader>

          <div className="flex-1 overflow-auto h-full p-6">
            <div className="space-y-6">
              <div className="bg-blue-900/20 border border-blue-800/50 rounded-md p-4">
                <h3 className="text-lg font-medium text-blue-400 mb-2">About This Guide</h3>
                <p className="text-gray-300">
                  {selectedGuide.id === "ig1"
                    ? "This comprehensive guide covers everything you need to know about interviewing at technology companies, from startups to FAANG corporations. It includes insights from hiring managers, technical interviewers, and successful candidates."
                    : selectedGuide.id === "ig2"
                      ? "This specialized guide focuses on healthcare technology and services roles, including compliance requirements, domain knowledge expectations, and industry-specific interview formats."
                      : selectedGuide.id === "ig3"
                        ? "This detailed handbook prepares you for roles in banking, fintech, and financial services organizations, with emphasis on regulatory knowledge, risk assessment, and technical requirements."
                        : "This guide provides strategies for interviewing in retail technology, e-commerce platforms, and consumer-focused businesses, with insights into the unique challenges and opportunities in this sector."}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-white">Table of Contents</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded cursor-pointer">
                    <div className="h-6 w-6 rounded bg-blue-900/30 flex items-center justify-center text-blue-400 text-xs">
                      1
                    </div>
                    <span className="text-gray-300">Industry Overview and Trends</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded cursor-pointer">
                    <div className="h-6 w-6 rounded bg-blue-900/30 flex items-center justify-center text-blue-400 text-xs">
                      2
                    </div>
                    <span className="text-gray-300">Common Interview Formats</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded cursor-pointer">
                    <div className="h-6 w-6 rounded bg-blue-900/30 flex items-center justify-center text-blue-400 text-xs">
                      3
                    </div>
                    <span className="text-gray-300">Technical Assessment Preparation</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded cursor-pointer">
                    <div className="h-6 w-6 rounded bg-blue-900/30 flex items-center justify-center text-blue-400 text-xs">
                      4
                    </div>
                    <span className="text-gray-300">Industry-Specific Questions and Answers</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded cursor-pointer">
                    <div className="h-6 w-6 rounded bg-blue-900/30 flex items-center justify-center text-blue-400 text-xs">
                      5
                    </div>
                    <span className="text-gray-300">Compensation Negotiation Strategies</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-white">Sample Content: Industry-Specific Questions</h3>
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-white mb-2">
                      {selectedGuide.id === "ig1"
                        ? "System Design: Design a URL Shortening Service"
                        : selectedGuide.id === "ig2"
                          ? "How would you ensure a healthcare application complies with HIPAA requirements?"
                          : selectedGuide.id === "ig3"
                            ? "Explain how you would implement a secure transaction processing system."
                            : "How would you design an inventory management system for an omnichannel retailer?"}
                    </h4>
                    <p className="text-gray-300 text-sm mb-3">
                      {selectedGuide.id === "ig1"
                        ? "This is a common system design question asked at many tech companies. The interviewer is looking for your ability to design a scalable, reliable service."
                        : selectedGuide.id === "ig2"
                          ? "Healthcare applications must comply with strict privacy and security regulations. This question tests your knowledge of these requirements."
                          : selectedGuide.id === "ig3"
                            ? "Financial services applications require robust security measures. This question evaluates your understanding of secure transaction processing."
                            : "Retail technology often involves complex inventory management across multiple channels. This question assesses your understanding of these challenges."}
                    </p>
                    <div className="bg-gray-750 p-3 rounded-md">
                      <h5 className="text-sm font-medium text-blue-400 mb-1">Key Points to Address:</h5>
                      <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                        <li>
                          {selectedGuide.id === "ig1"
                            ? "API design for URL creation and redirection"
                            : selectedGuide.id === "ig2"
                              ? "Data encryption at rest and in transit"
                              : selectedGuide.id === "ig3"
                                ? "Multi-factor authentication implementation"
                                : "Real-time inventory synchronization across channels"}
                        </li>
                        <li>
                          {selectedGuide.id === "ig1"
                            ? "Database schema and storage considerations"
                            : selectedGuide.id === "ig2"
                              ? "Access controls and audit logging"
                              : selectedGuide.id === "ig3"
                                ? "Fraud detection mechanisms"
                                : "Demand forecasting and stock optimization"}
                        </li>
                        <li>
                          {selectedGuide.id === "ig1"
                            ? "Scaling strategies for high traffic"
                            : selectedGuide.id === "ig2"
                              ? "Patient data privacy protections"
                              : selectedGuide.id === "ig3"
                                ? "Regulatory compliance considerations"
                                : "Return processing and inventory adjustments"}
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                  <Download className="h-4 w-4 mr-2" />
                  Download Full Guide
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open in New Tab
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
