import type { Metadata } from "next"
import DashboardHeader from "@/components/dashboard-header"
import AiChatAssistant from "@/components/ai-chat-assistant"
import StudyMaterials from "@/components/study-materials"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

export const metadata: Metadata = { title: "AI Study Assistant | Career Glimpse", description: "Get focused help with study materials, career goals, and interview preparation." }

export default function AiAssistantPage() {
  return <div className="min-h-screen bg-background"><DashboardHeader darkMode /><main className="container mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:gap-10 lg:py-12"><div className="flex flex-col gap-4"><Badge variant="outline" className="w-fit gap-2 rounded-full border-primary/30 bg-primary/10 text-primary"><Sparkles />Career copilot</Badge><div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between"><div><h1 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">Turn questions into your next breakthrough.</h1><p className="mt-3 max-w-2xl text-pretty leading-6 text-muted-foreground">Get clear explanations, practical study plans, and interview-ready guidance grounded in your learning goals.</p></div><p className="max-w-xs text-sm leading-6 text-muted-foreground lg:text-right">Your private workspace for focused learning and career momentum.</p></div></div><div className="grid gap-6 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.8fr)] lg:items-start"><section className="order-2 lg:order-1"><StudyMaterials /></section><section className="order-1 lg:order-2"><AiChatAssistant /></section></div></main></div>
}
