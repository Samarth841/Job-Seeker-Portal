import type { Metadata } from "next"
import Image from "next/image"
import DashboardHeader from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Users, Target, Award, Lightbulb, Heart, Mail, Phone, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Career Glimpse",
  description: "Learn about Career Glimpse, our mission, team, and how we help job seekers succeed",
}

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">About Career Glimpse</h1>
          <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
            Empowering job seekers with the skills, knowledge, and connections they need to thrive in today's
            competitive job market.
          </p>

          <div className="mb-12 relative rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-black/50 z-10"></div>
            <Image
              src="/Mission.jpg"
              alt="Career Glimpse Team"
              width={1000}
              height={400}
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Transforming Careers Since 2018</h2>
              <p className="text-xl text-white max-w-2xl">
                We've helped over 25,000 students worldwide achieve their career goals through quality education and job
                placement.
              </p>
            </div>
          </div>

          <Tabs defaultValue="mission" className="w-full mb-12">
            <TabsList className="grid grid-cols-4 w-full bg-gray-900">
              <TabsTrigger value="mission" className="data-[state=active]:bg-gray-800">
                Our Mission
              </TabsTrigger>
              <TabsTrigger value="team" className="data-[state=active]:bg-gray-800">
                Our Team
              </TabsTrigger>
              <TabsTrigger value="values" className="data-[state=active]:bg-gray-800">
                Our Values
              </TabsTrigger>
              <TabsTrigger value="story" className="data-[state=active]:bg-gray-800">
                Our Story
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mission" className="mt-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/2">
                      <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                      <p className="text-gray-300 mb-4">
                        At Career Glimpse, we're on a mission to transform how people prepare for and advance in their
                        careers. We believe that everyone deserves access to high-quality education that leads directly
                        to meaningful employment opportunities.
                      </p>
                      <p className="text-gray-300 mb-4">
                        We're committed to bridging the gap between education and employment by providing:
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-300">Industry-relevant curriculum designed by experts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-300">
                            Hands-on learning experiences that build practical skills
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-300">
                            AI-powered learning assistance for personalized education
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <span className="text-gray-300">Direct connections to employment opportunities</span>
                        </li>
                      </ul>
                    </div>
                    <div className="md:w-1/2 flex items-center justify-center">
                      <div className="relative h-[300px] w-full rounded-xl overflow-hidden">
                        <Image
                          src="/Mission.jpg"
                          alt="Our Mission"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="mt-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-6">Meet Our Leadership Team</h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      {
                        name: "Sarah Johnson",
                        role: "Founder & CEO",
                        bio: "Former tech executive with 15+ years of experience in education technology.",
                        image: "/Sarah.jpg",
                      },
                      {
                        name: "Michael Chen",
                        role: "Chief Technology Officer",
                        bio: "AI specialist with a background in developing educational platforms.",
                        image: "/Michael.jpg",
                      },
                      {
                        name: "Priya Patel",
                        role: "Head of Curriculum",
                        bio: "PhD in Education with expertise in designing industry-relevant courses.",
                        image: "/priya.jpg",
                      },
                      {
                        name: "James Wilson",
                        role: "Director of Career Services",
                        bio: "Former recruiter with extensive connections in the tech industry.",
                        image: "/James.jpg",
                      },
                      {
                        name: "Elena Rodriguez",
                        role: "Chief Marketing Officer",
                        bio: "Digital marketing expert focused on educational outreach and student success stories.",
                        image: "/Elena.jpg",
                      },
                      {
                        name: "David Kim",
                        role: "Head of Student Success",
                        bio: "Dedicated to ensuring students achieve their career goals through personalized support.",
                        image: "/David.jpg",
                      },
                    ].map((member, index) => (
                      <div
                        key={index}
                        className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all"
                      >
                        <div className="flex flex-col items-center text-center">
                          <div className="h-24 w-24 rounded-full overflow-hidden mb-4">
                            <Image
                              src={member.image || "/Mission.jpg"}
                              alt={member.name}
                              width={96}
                              height={96}
                              className="object-cover"
                            />
                          </div>
                          <h4 className="text-lg font-semibold text-white">{member.name}</h4>
                          <p className="text-blue-400 text-sm mb-2">{member.role}</p>
                          <p className="text-gray-300 text-sm">{member.bio}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="h-6 w-6 text-blue-400" />
                      <h4 className="text-xl font-semibold text-white">Our Broader Team</h4>
                    </div>
                    <p className="text-gray-300">
                      Beyond our leadership, Career Glimpse is powered by a diverse team of 50+ professionals including:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
                      <li className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Industry-experienced instructors</span>
                      </li>
                      <li className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Curriculum developers</span>
                      </li>
                      <li className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Career coaches</span>
                      </li>
                      <li className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Student success managers</span>
                      </li>
                      <li className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>AI and technology specialists</span>
                      </li>
                      <li className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Industry partnership coordinators</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="values" className="mt-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-6">Our Core Values</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-10 w-10 rounded-full bg-blue-900/30 flex items-center justify-center">
                          <Target className="h-5 w-5 text-blue-400" />
                        </div>
                        <h4 className="text-lg font-semibold text-white">Results-Focused Education</h4>
                      </div>
                      <p className="text-gray-300">
                        We measure our success by our students' career outcomes. Every course, feature, and service is
                        designed with your employment goals in mind.
                      </p>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-10 w-10 rounded-full bg-purple-900/30 flex items-center justify-center">
                          <Lightbulb className="h-5 w-5 text-purple-400" />
                        </div>
                        <h4 className="text-lg font-semibold text-white">Innovation in Learning</h4>
                      </div>
                      <p className="text-gray-300">
                        We continuously evolve our platform with cutting-edge technology like AI assistance to provide
                        the most effective learning experience possible.
                      </p>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-10 w-10 rounded-full bg-green-900/30 flex items-center justify-center">
                          <Award className="h-5 w-5 text-green-400" />
                        </div>
                        <h4 className="text-lg font-semibold text-white">Excellence in Content</h4>
                      </div>
                      <p className="text-gray-300">
                        We partner with industry leaders to create curriculum that reflects current workplace demands
                        and prepares you for real-world challenges.
                      </p>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-10 w-10 rounded-full bg-red-900/30 flex items-center justify-center">
                          <Heart className="h-5 w-5 text-red-400" />
                        </div>
                        <h4 className="text-lg font-semibold text-white">Student-Centered Support</h4>
                      </div>
                      <p className="text-gray-300">
                        We believe in personalized education that adapts to your needs, learning style, and career goals
                        with comprehensive support throughout your journey.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="story" className="mt-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/2">
                      <h3 className="text-2xl font-bold text-white mb-4">Our Story</h3>
                      <p className="text-gray-300 mb-4">
                        Career Glimpse was founded in 2018 with a simple idea: to create a platform that bridges the gap
                        between education and employment. We started with a small team of passionate educators and
                        industry professionals who wanted to make a difference in how people learn and find jobs.
                      </p>
                      <p className="text-gray-300 mb-4">
                        Our founder, Sarah Johnson, experienced firsthand the disconnect between traditional education
                        and job market demands. After struggling to find qualified candidates as a tech executive, she
                        decided to build a solution that would prepare students with exactly the skills employers need.
                      </p>
                      <p className="text-gray-300">
                        Today, we've grown to serve over 25,000 students worldwide, with a placement rate of 87% for our
                        graduates. Our comprehensive curriculum is designed with input from industry leaders to ensure
                        you learn skills that employers actually need.
                      </p>

                      <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-900/30 flex items-center justify-center">
                            <span className="text-blue-400 font-bold">1</span>
                          </div>
                          <div>
                            <h5 className="font-medium text-white">2018: Foundation</h5>
                            <p className="text-sm text-gray-400">
                              Career Glimpse was established with our first web development course
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-900/30 flex items-center justify-center">
                            <span className="text-blue-400 font-bold">2</span>
                          </div>
                          <div>
                            <h5 className="font-medium text-white">2020: Expansion</h5>
                            <p className="text-sm text-gray-400">
                              Added data science, UX/UI design, and digital marketing tracks
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-900/30 flex items-center justify-center">
                            <span className="text-blue-400 font-bold">3</span>
                          </div>
                          <div>
                            <h5 className="font-medium text-white">2022: AI Integration</h5>
                            <p className="text-sm text-gray-400">
                              Launched our AI-powered learning assistant to personalize education
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-900/30 flex items-center justify-center">
                            <span className="text-blue-400 font-bold">4</span>
                          </div>
                          <div>
                            <h5 className="font-medium text-white">2023: Global Reach</h5>
                            <p className="text-sm text-gray-400">
                              Expanded to serve students in over 50 countries worldwide
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="md:w-1/2 flex items-center justify-center">
                      <div className="relative h-[400px] w-full rounded-xl overflow-hidden">
                        <Image
                          src="/Story.jpg"
                          alt="Our Story"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="bg-gray-900 border-gray-800 mb-12">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-white mb-6">Our Impact</h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">25,000+</div>
                  <p className="text-gray-300">Students Trained</p>
                </div>

                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">87%</div>
                  <p className="text-gray-300">Job Placement Rate</p>
                </div>

                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
                  <p className="text-gray-300">Countries Reached</p>
                </div>

                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
                  <p className="text-gray-300">Hiring Partners</p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h4 className="text-xl font-semibold text-white mb-4">Student Success Stories</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      name: "Alex Rivera",
                      course: "Web Development",
                      company: "Google",
                      quote:
                        "Career Glimpse helped me transition from retail to tech in just 6 months. The skills I learned were exactly what employers were looking for.",
                      image: "/Alex.jpg",
                    },
                    {
                      name: "Taylor Kim",
                      course: "Data Science",
                      company: "Amazon",
                      quote:
                        "The hands-on projects and AI assistant made complex concepts accessible. I landed my dream job before even finishing the course.",
                      image: "/Taylor.jpg",
                    },
                    {
                      name: "Jordan Smith",
                      course: "UX/UI Design",
                      company: "Adobe",
                      quote:
                        "The portfolio I built during my course impressed every interviewer. Career Glimpse's industry connections were invaluable.",
                      image: "/Jordan.jpg",
                    },
                  ].map((story, index) => (
                    <div key={index} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="h-12 w-12 rounded-full overflow-hidden flex-shrink-0">
                          <Image
                            src={story.image || "/placeholder.svg"}
                            alt={story.name}
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h5 className="font-medium text-white">{story.name}</h5>
                          <p className="text-sm text-gray-400">
                            {story.course} → {story.company}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm italic">"{story.quote}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Us</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-blue-900/30 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-blue-400" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">Email Us</h4>
                  </div>
                  <p className="text-gray-300">info@careerglimpse.com</p>
                  <p className="text-gray-300 mt-2">support@careerglimpse.com</p>
                </div>

                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-green-900/30 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-green-400" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">Call Us</h4>
                  </div>
                  <p className="text-gray-300">Main: +1 (555) 123-4567</p>
                  <p className="text-gray-300 mt-2">Support: +1 (555) 987-6543</p>
                </div>

                <div className="bg-gray-800 rounded-lg p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-purple-900/30 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-purple-400" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">Visit Us</h4>
                  </div>
                  <p className="text-gray-300">123 Innovation Way</p>
                  <p className="text-gray-300 mt-2">San Francisco, CA 94103</p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-300 mb-4">
                  We'd love to hear from you! Whether you have questions about our courses, need technical support, or
                  want to explore partnership opportunities, our team is here to help.
                </p>
                <p className="text-blue-400">Office Hours: Monday-Friday, 9am-6pm PT</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
