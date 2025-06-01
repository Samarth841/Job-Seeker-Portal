"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { BookOpen, FileText, Video, Download, CheckCircle, Clock, BookMarked, FileQuestion } from "lucide-react"
import PdfViewer from "./pdf-viewer"
import VideoPlayer from "./video-player"

// Sample PDF URLs for demonstration
const samplePdfUrls = {
  "Web Development Fundamentals": "web developer.pdf",
  "JavaScript Core Concepts": "js Fundamentals.pdf",
}

// Sample video URLs for demonstration
const sampleVideoUrls = {
  "HTML & CSS Basics": "html and css.mp4",
  "Working with DOM": "dom.mp4",
}

const courseModules = [
  {
    id: 1,
    title: "Introduction to Web Development",
    completed: true,
    materials: [
      { id: 1, type: "pdf", title: "Web Development Fundamentals", size: "2.4 MB" },
      { id: 2, type: "video", title: "HTML & CSS Basics", duration: "45 min" },
      { id: 3, type: "quiz", title: "Module 1 Assessment", questions: 10 },
    ],
  },
  {
    id: 2,
    title: "JavaScript Essentials",
    completed: true,
    materials: [
      { id: 4, type: "pdf", title: "JavaScript Core Concepts", size: "3.1 MB" },
      { id: 5, type: "video", title: "Working with DOM", duration: "38 min" },
      { id: 6, type: "quiz", title: "JavaScript Basics Quiz", questions: 15 },
    ],
  },
  {
    id: 3,
    title: "React Fundamentals",
    completed: false,
    materials: [
      { id: 7, type: "pdf", title: "React Component Architecture", size: "4.2 MB" },
      { id: 8, type: "video", title: "State and Props", duration: "52 min" },
      { id: 9, type: "quiz", title: "React Concepts Assessment", questions: 12 },
    ],
  },
  {
    id: 4,
    title: "Next.js and Server Components",
    completed: false,
    materials: [
      { id: 10, type: "pdf", title: "Next.js App Router Guide", size: "5.7 MB" },
      { id: 11, type: "video", title: "Building with Server Components", duration: "64 min" },
      { id: 12, type: "quiz", title: "Next.js Advanced Concepts", questions: 18 },
    ],
  },
]

export default function StudyMaterials() {
  const [activeModule, setActiveModule] = useState(courseModules[0])
  const [isPdfViewerOpen, setIsPdfViewerOpen] = useState(false)
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false)
  const [selectedContent, setSelectedContent] = useState<{ title: string; type: string }>({ title: "", type: "" })

  const handleOpenContent = (title: string, type: string) => {
    setSelectedContent({ title, type })

    if (type === "pdf") {
      // Add visual feedback that the PDF is being opened
      const pdfUrl =
        samplePdfUrls[title as keyof typeof samplePdfUrls] || "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF1.pdf"

      console.log(`Opening PDF: ${title} - ${pdfUrl}`)
      setIsPdfViewerOpen(true)
    } else if (type === "video") {
      // Add visual feedback that the video is being opened
      const videoUrl =
        sampleVideoUrls[title as keyof typeof sampleVideoUrls] ||
        "video.mp4"

      console.log(`Opening video: ${title} - ${videoUrl}`)
      setIsVideoPlayerOpen(true)
    }
  }

  return (
    <>
      <Card className="shadow-lg border-gray-800 h-[600px] flex flex-col bg-gray-900">
        <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
          <CardTitle className="flex items-center gap-2">
            <BookMarked className="h-5 w-5" />
            Study Materials
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-hidden">
          <Tabs defaultValue="modules" className="h-full flex flex-col">
            <TabsList className="grid grid-cols-2 mx-4 mt-4 bg-gray-800">
              <TabsTrigger value="modules" className="data-[state=active]:bg-gray-700">
                Modules
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-gray-700">
                Resources
              </TabsTrigger>
            </TabsList>

            <TabsContent value="modules" className="flex-1 overflow-y-auto p-4 space-y-4">
              {courseModules.map((module) => (
                <div
                  key={module.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    activeModule.id === module.id
                      ? "bg-gray-800 border-gray-700"
                      : "bg-gray-900 border-gray-800 hover:bg-gray-800"
                  }`}
                  onClick={() => setActiveModule(module)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-6 w-6 rounded-full flex items-center justify-center ${
                          module.completed ? "bg-green-900 text-green-400" : "bg-blue-900 text-blue-400"
                        }`}
                      >
                        {module.completed ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                      </div>
                      <h3 className="font-medium text-white">{module.title}</h3>
                    </div>
                    <span className="text-xs text-gray-400">{module.materials.length} items</span>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="resources" className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                <h3 className="font-medium text-gray-300">Module: {activeModule.title}</h3>

                {activeModule.materials.map((material) => (
                  <div
                    key={material.id}
                    className="p-3 rounded-lg border border-gray-800 hover:border-blue-500 hover:bg-gray-800 transition-all cursor-pointer relative group"
                    onClick={() => handleOpenContent(material.title, material.type)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {material.type === "pdf" && (
                          <div className="h-8 w-8 rounded-full bg-red-900/30 text-red-400 flex items-center justify-center">
                            <FileText className="h-4 w-4" />
                          </div>
                        )}
                        {material.type === "video" && (
                          <div className="h-8 w-8 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center">
                            <Video className="h-4 w-4" />
                          </div>
                        )}
                        {material.type === "quiz" && (
                          <div className="h-8 w-8 rounded-full bg-amber-900/30 text-amber-400 flex items-center justify-center">
                            <FileQuestion className="h-4 w-4" />
                          </div>
                        )}
                        <div>
                          <h4 className="font-medium text-white">{material.title}</h4>
                          <p className="text-xs text-gray-400">
                            {material.type === "pdf" && `PDF Document • ${material.size}`}
                            {material.type === "video" && `Video Lesson • ${material.duration}`}
                            {material.type === "quiz" && `Assessment • ${material.questions} questions`}
                          </p>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleOpenContent(material.title, material.type)
                        }}
                      >
                        {material.type === "pdf" || material.type === "video" ? (
                          <Download className="h-4 w-4" />
                        ) : (
                          <BookOpen className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    {material.type === "pdf" && (
                      <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-medium">
                          Click to View
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* PDF Viewer Modal */}
      {isPdfViewerOpen && selectedContent.type === "pdf" && (
        <PdfViewer
          isOpen={isPdfViewerOpen}
          onClose={() => setIsPdfViewerOpen(false)}
          title={selectedContent.title}
          pdfUrl={
            samplePdfUrls[selectedContent.title as keyof typeof samplePdfUrls] ||
            "web developer.pdf"
          }
        />
      )}

      {/* Video Player Modal */}
      {isVideoPlayerOpen && selectedContent.type === "video" && (
        <VideoPlayer
          isOpen={isVideoPlayerOpen}
          onClose={() => setIsVideoPlayerOpen(false)}
          title={selectedContent.title}
          videoUrl={
            sampleVideoUrls[selectedContent.title as keyof typeof sampleVideoUrls] ||
            "html and css.mp4"
          }
        />
      )}
    </>
  )
}
