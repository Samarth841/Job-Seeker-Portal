import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import AiChatAssistant from "@/components/ai-chat-assistant"
import StudyMaterials from "@/components/study-materials"

export const metadata: Metadata = {
  title: "AI Study Assistant | Career Glimpse",
  description: "Get help with your study materials using our AI assistant",
}

export default function AiAssistantPage() {
  return (
    <div className="min-h-screen bg-black">
      <DashboardHeader darkMode={true} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">Your AI Study Assistant</h1>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto mb-12">
          Get instant help with your course materials. Our AI assistant can answer questions, explain concepts, and help
          you understand difficult topics.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 order-2 lg:order-1">
            <StudyMaterials />
          </div>
          <div className="lg:col-span-2 order-1 lg:order-2">
            <AiChatAssistant />
          </div>
        </div>
      </main>
    </div>
  )
}
