"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  FileText,
  Video,
  BookOpen,
  Bot,
  CheckCircle,
  ExternalLink,
  Download,
  Play,
  Sparkles,
  Lightbulb,
  Zap,
  MessageSquare,
} from "lucide-react"
import Image from "next/image"

export default function FeatureHighlights() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleFeatureClick = (feature: string) => {
    setSelectedFeature(feature)
    setIsDialogOpen(true)
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        <Card
          className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all cursor-pointer group"
          onClick={() => handleFeatureClick("pdf")}
        >
          <CardHeader className="pb-2">
            <div className="h-12 w-12 rounded-full bg-blue-900/30 flex items-center justify-center mb-2 group-hover:bg-blue-900/50 transition-colors">
              <FileText className="h-6 w-6 text-blue-400" />
            </div>
            <CardTitle className="text-white group-hover:text-blue-400 transition-colors">Interactive PDFs</CardTitle>
            <CardDescription className="text-gray-400">
              Access and view course materials directly in your browser
            </CardDescription>
          </CardHeader>
          <CardContent className="text-gray-300 text-sm">
            Click on any PDF document to open our interactive viewer with zoom, navigation, and download options.
            <div className="mt-3 text-blue-400 text-xs flex items-center">
              <span>Learn more</span>
              <ExternalLink className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-gray-900 border-gray-800 hover:border-purple-500 transition-all cursor-pointer group"
          onClick={() => handleFeatureClick("video")}
        >
          <CardHeader className="pb-2">
            <div className="h-12 w-12 rounded-full bg-purple-900/30 flex items-center justify-center mb-2 group-hover:bg-purple-900/50 transition-colors">
              <Video className="h-6 w-6 text-purple-400" />
            </div>
            <CardTitle className="text-white group-hover:text-purple-400 transition-colors">Video Lessons</CardTitle>
            <CardDescription className="text-gray-400">
              Watch instructional videos with our built-in player
            </CardDescription>
          </CardHeader>
          <CardContent className="text-gray-300 text-sm">
            Stream video content with playback controls, volume adjustment, and full-screen viewing.
            <div className="mt-3 text-purple-400 text-xs flex items-center">
              <span>Learn more</span>
              <ExternalLink className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-gray-900 border-gray-800 hover:border-amber-500 transition-all cursor-pointer group"
          onClick={() => handleFeatureClick("exercise")}
        >
          <CardHeader className="pb-2">
            <div className="h-12 w-12 rounded-full bg-amber-900/30 flex items-center justify-center mb-2 group-hover:bg-amber-900/50 transition-colors">
              <BookOpen className="h-6 w-6 text-amber-400" />
            </div>
            <CardTitle className="text-white group-hover:text-amber-400 transition-colors">
              Interactive Exercises
            </CardTitle>
            <CardDescription className="text-gray-400">
              Practice what you've learned with hands-on exercises
            </CardDescription>
          </CardHeader>
          <CardContent className="text-gray-300 text-sm">
            Reinforce your knowledge with quizzes, coding challenges, and practical assignments.
            <div className="mt-3 text-amber-400 text-xs flex items-center">
              <span>Learn more</span>
              <ExternalLink className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-gray-900 border-gray-800 hover:border-green-500 transition-all cursor-pointer group"
          onClick={() => handleFeatureClick("ai")}
        >
          <CardHeader className="pb-2">
            <div className="h-12 w-12 rounded-full bg-green-900/30 flex items-center justify-center mb-2 group-hover:bg-green-900/50 transition-colors">
              <Bot className="h-6 w-6 text-green-400" />
            </div>
            <CardTitle className="text-white group-hover:text-green-400 transition-colors">AI Assistant</CardTitle>
            <CardDescription className="text-gray-400">Get help from our intelligent study assistant</CardDescription>
          </CardHeader>
          <CardContent className="text-gray-300 text-sm">
            Ask questions about course materials and receive instant, personalized explanations.
            <div className="mt-3 text-green-400 text-xs flex items-center">
              <span>Learn more</span>
              <ExternalLink className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-gray-900 text-white border-gray-800 max-w-4xl">
          {selectedFeature === "pdf" && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-blue-900/30 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">Interactive PDF Viewer</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Access and study course materials with our advanced PDF viewer
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <div className="relative h-[300px] w-full rounded-lg overflow-hidden border border-gray-700">
                    <Image src="/placeholder.svg?height=300&width=500" alt="PDF Viewer" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Play className="h-4 w-4 mr-1" />
                        Watch Demo
                      </Button>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <h3 className="text-lg font-semibold text-white">Key Features</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                        <span className="text-gray-300">Zoom in/out and page navigation controls</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                        <span className="text-gray-300">Text search functionality</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                        <span className="text-gray-300">Bookmark important pages</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                        <span className="text-gray-300">Highlight text and add notes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                        <span className="text-gray-300">One-click download option</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">About Our PDF Materials</h3>
                    <p className="text-gray-300">
                      Our interactive PDF viewer provides a seamless learning experience, allowing you to access
                      comprehensive course materials directly in your browser. No need to download files or use external
                      applications - everything you need is integrated into our platform.
                    </p>
                    <p className="text-gray-300 mt-3">
                      Each course includes professionally designed PDF materials that cover theoretical concepts,
                      practical examples, and reference guides. These documents are optimized for both on-screen reading
                      and printing.
                    </p>
                  </div>

                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-400" />
                      How to Use
                    </h4>
                    <ol className="space-y-2 text-gray-300 list-decimal pl-5">
                      <li>Navigate to any course module in your study materials</li>
                      <li>Click on any PDF document to open it in the viewer</li>
                      <li>Use the navigation controls to move between pages</li>
                      <li>Zoom in for detailed diagrams or code examples</li>
                      <li>Download the PDF for offline study if needed</li>
                    </ol>
                  </div>

                  <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-900/30">
                    <h4 className="font-medium text-white mb-2">Available in All Courses</h4>
                    <p className="text-gray-300 text-sm">
                      Our PDF viewer is available for all course materials across all of our programs. Your progress and
                      annotations are saved automatically and synced across devices.
                    </p>
                    <Button className="mt-3 bg-blue-600 hover:bg-blue-700">
                      <Download className="h-4 w-4 mr-1" />
                      Try Sample PDF
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedFeature === "video" && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-purple-900/30 flex items-center justify-center">
                    <Video className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">Video Lessons</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Learn through high-quality video content with our advanced player
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <div className="relative h-[300px] w-full rounded-lg overflow-hidden border border-gray-700 bg-black flex items-center justify-center">
                    <Play className="h-16 w-16 text-purple-400 opacity-80 hover:opacity-100 transition-opacity cursor-pointer" />
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-8 flex items-center justify-between px-4">
                      <div className="flex items-center gap-2">
                        <Play className="h-4 w-4 text-white" />
                        <div className="h-1 w-24 bg-gray-700 rounded-full">
                          <div className="h-1 w-1/3 bg-purple-500 rounded-full"></div>
                        </div>
                        <span className="text-xs text-gray-300">12:34 / 45:00</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Volume className="h-4 w-4 text-white" />
                        <Maximize className="h-4 w-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <h3 className="text-lg font-semibold text-white">Video Player Features</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-purple-400 mt-0.5" />
                        <span className="text-gray-300">Adjustable playback speed (0.5x to 2x)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-purple-400 mt-0.5" />
                        <span className="text-gray-300">High-definition video quality</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-purple-400 mt-0.5" />
                        <span className="text-gray-300">Closed captions and transcripts</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-purple-400 mt-0.5" />
                        <span className="text-gray-300">Chapter markers for easy navigation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-purple-400 mt-0.5" />
                        <span className="text-gray-300">Remembers where you left off</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">About Our Video Content</h3>
                    <p className="text-gray-300">
                      Our video lessons provide clear, concise explanations of complex concepts through
                      professional-quality recordings. Each video is carefully structured to build your knowledge step
                      by step, with practical demonstrations and real-world examples.
                    </p>
                    <p className="text-gray-300 mt-3">
                      Videos are taught by industry experts with years of experience in their fields. They break down
                      difficult topics into manageable segments, making learning more effective and engaging.
                    </p>
                  </div>

                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-purple-400" />
                      Video Content Types
                    </h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center mt-0.5">
                          <Play className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Concept Explanations:</strong> Clear breakdowns of theoretical knowledge
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center mt-0.5">
                          <Play className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Practical Demonstrations:</strong> Step-by-step walkthroughs
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center mt-0.5">
                          <Play className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Case Studies:</strong> Real-world applications and examples
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center mt-0.5">
                          <Play className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Expert Interviews:</strong> Insights from industry professionals
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-900/20 p-4 rounded-lg border border-purple-900/30">
                    <h4 className="font-medium text-white mb-2">Offline Viewing</h4>
                    <p className="text-gray-300 text-sm">
                      Premium subscribers can download videos for offline viewing on our mobile app. Perfect for
                      learning on-the-go or in areas with limited internet connectivity.
                    </p>
                    <Button className="mt-3 bg-purple-600 hover:bg-purple-700">
                      <Play className="h-4 w-4 mr-1" />
                      Watch Sample Lesson
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedFeature === "exercise" && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-amber-900/30 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-amber-400" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">Interactive Exercises</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Reinforce your learning with hands-on practice and assessments
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <div className="relative h-[300px] w-full rounded-lg overflow-hidden border border-gray-700">
                    <Image
                      src="/placeholder.svg?height=300&width=500"
                      alt="Interactive Exercise"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                      <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                        <Zap className="h-4 w-4 mr-1" />
                        Try Demo Exercise
                      </Button>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <h3 className="text-lg font-semibold text-white">Exercise Types</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                        <span className="text-gray-300">Multiple-choice quizzes with instant feedback</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                        <span className="text-gray-300">Interactive coding challenges with live execution</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                        <span className="text-gray-300">Drag-and-drop exercises for visual learning</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                        <span className="text-gray-300">Case study analysis with guided questions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                        <span className="text-gray-300">Project-based assignments with detailed rubrics</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Learning Through Practice</h3>
                    <p className="text-gray-300">
                      Our interactive exercises are designed to reinforce theoretical concepts through practical
                      application. Research shows that active learning through practice leads to better retention and
                      deeper understanding of the material.
                    </p>
                    <p className="text-gray-300 mt-3">
                      Each exercise is carefully crafted to test specific skills and knowledge areas, with difficulty
                      levels that progressively increase as you advance through the course. Immediate feedback helps you
                      identify areas for improvement and track your progress.
                    </p>
                  </div>

                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-amber-400" />
                      Key Benefits
                    </h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-amber-900/30 text-amber-400 flex items-center justify-center mt-0.5">
                          <CheckCircle className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Active Learning:</strong> Apply concepts immediately after learning them
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-amber-900/30 text-amber-400 flex items-center justify-center mt-0.5">
                          <CheckCircle className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Instant Feedback:</strong> Learn from mistakes in real-time
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-amber-900/30 text-amber-400 flex items-center justify-center mt-0.5">
                          <CheckCircle className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Progress Tracking:</strong> Monitor your improvement over time
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-amber-900/30 text-amber-400 flex items-center justify-center mt-0.5">
                          <CheckCircle className="h-3 w-3" />
                        </div>
                        <span>
                          <strong>Practical Skills:</strong> Develop job-ready capabilities
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-900/30">
                    <h4 className="font-medium text-white mb-2">Coding Exercises</h4>
                    <p className="text-gray-300 text-sm">
                      For technical courses, our integrated code editor allows you to write, test, and debug code
                      directly in your browser. The system automatically evaluates your solutions and provides detailed
                      feedback on your approach.
                    </p>
                    <div className="mt-3 bg-gray-950 p-2 rounded text-xs font-mono text-green-400">
                      <p>// Example coding challenge</p>
                      <p>function reverseString(str) {"{"}</p>
                      <p>&nbsp;&nbsp;// Your code here</p>
                      <p>{"}"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedFeature === "ai" && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-green-900/30 flex items-center justify-center">
                    <Bot className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-white">AI Study Assistant</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Get personalized help and explanations from our intelligent AI assistant
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <div className="relative h-[300px] w-full rounded-lg overflow-hidden border border-gray-700 bg-gray-950 p-4">
                    <div className="h-full flex flex-col">
                      <div className="flex-1 overflow-y-auto space-y-4">
                        <div className="flex items-start gap-2">
                          <div className="h-8 w-8 rounded-full bg-green-900/30 flex items-center justify-center flex-shrink-0">
                            <Bot className="h-4 w-4 text-green-400" />
                          </div>
                          <div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300">
                            <p>
                              Hello! I'm your AI study assistant. How can I help you with your course materials today?
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 justify-end">
                          <div className="bg-green-900/30 rounded-lg p-3 text-sm text-gray-300">
                            <p>Can you explain how React hooks work?</p>
                          </div>
                          <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs text-white">You</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="h-8 w-8 rounded-full bg-green-900/30 flex items-center justify-center flex-shrink-0">
                            <Bot className="h-4 w-4 text-green-400" />
                          </div>
                          <div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300">
                            <p>
                              React Hooks are functions that let you "hook into" React state and lifecycle features from
                              function components. They were introduced in React 16.8 as a way to use state and other
                              React features without writing a class.
                            </p>
                            <p className="mt-2">The most commonly used hooks are:</p>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li>useState: For managing state in function components</li>
                              <li>useEffect: For handling side effects (similar to lifecycle methods)</li>
                              <li>useContext: For consuming context in your components</li>
                            </ul>
                            <p className="mt-2">Would you like me to provide a code example?</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Ask a question about your course..."
                          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white"
                        />
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <h3 className="text-lg font-semibold text-white">AI Assistant Capabilities</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                        <span className="text-gray-300">
                          Answers questions about course content in natural language
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                        <span className="text-gray-300">Provides additional examples and explanations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                        <span className="text-gray-300">Helps troubleshoot code and debug errors</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                        <span className="text-gray-300">Suggests relevant study materials based on your questions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                        <span className="text-gray-300">Available 24/7 for immediate assistance</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Personalized Learning Support</h3>
                    <p className="text-gray-300">
                      Our AI Study Assistant is designed to provide personalized help whenever you need it. Whether
                      you're struggling with a concept, need clarification on course materials, or want additional
                      examples, our AI is here to assist you 24/7.
                    </p>
                    <p className="text-gray-300 mt-3">
                      Unlike generic AI tools, our assistant is specifically trained on your course materials, ensuring
                      accurate and relevant responses that align with what you're learning. It can explain complex
                      topics in simple terms, provide step-by-step guidance, and even help you prepare for assessments.
                    </p>
                  </div>

                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-green-400" />
                      How to Use the AI Assistant
                    </h4>
                    <ol className="space-y-2 text-gray-300 list-decimal pl-5">
                      <li>Access the AI Assistant from any course page</li>
                      <li>Type your question in natural language</li>
                      <li>Receive instant, contextual responses</li>
                      <li>Ask follow-up questions for deeper understanding</li>
                      <li>Request code examples or additional resources</li>
                    </ol>
                  </div>

                  <div className="bg-green-900/20 p-4 rounded-lg border border-green-900/30">
                    <h4 className="font-medium text-white mb-2">Learning Enhancement</h4>
                    <p className="text-gray-300 text-sm">
                      Studies show that having immediate access to help when you encounter difficulties significantly
                      improves learning outcomes. Our AI Assistant ensures you never get stuck or frustrated, keeping
                      your learning journey smooth and productive.
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="bg-gray-800 p-2 rounded text-center">
                        <div className="text-green-400 text-xl font-bold">92%</div>
                        <div className="text-xs text-gray-400">of students report faster progress</div>
                      </div>
                      <div className="bg-gray-800 p-2 rounded text-center">
                        <div className="text-green-400 text-xl font-bold">24/7</div>
                        <div className="text-xs text-gray-400">instant support availability</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h4 className="font-medium text-white mb-2">Example Questions You Can Ask</h4>
                    <ul className="space-y-1 text-gray-300 text-sm">
                      <li>• "Can you explain how React's useEffect hook works?"</li>
                      <li>• "What's the difference between SQL and NoSQL databases?"</li>
                      <li>• "Help me debug this JavaScript code snippet..."</li>
                      <li>• "Can you provide an example of a responsive design pattern?"</li>
                      <li>• "What are the key principles of user-centered design?"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

// Helper component for the video player example
function Volume(props: any) {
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
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

// Helper component for the video player example
function Maximize(props: any) {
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
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}
