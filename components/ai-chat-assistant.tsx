"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bot, User, Paperclip, Sparkles } from "lucide-react"

type Message = {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

// Sample responses for the AI assistant
const aiResponses = {
  greeting: "Hello! I'm your AI study assistant. How can I help you with your course materials today?",
  courseQuestions: [
    "I can explain any concept from your course materials. Just ask me a specific question!",
    "Need help understanding a particular topic? I'm here to assist you.",
    "I can break down complex ideas into simpler explanations. What are you struggling with?",
  ],
  fallback: "I'm here to help with your course materials. Could you please ask a question related to your studies?",
}

export default function AiChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: aiResponses.greeting,
      role: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI thinking and responding
    setTimeout(() => {
      let response: string

      // Simple keyword matching for demo purposes
      if (input.toLowerCase().includes("web") || input.toLowerCase().includes("development")) {
        response =
          "Web development is a broad field that encompasses everything from HTML, CSS, and JavaScript to frameworks like React and Next.js. Our Web Development Masterclass covers all these topics in depth. Is there a specific concept you'd like me to explain?"
      } else if (input.toLowerCase().includes("data") || input.toLowerCase().includes("science")) {
        response =
          "Data Science combines statistics, mathematics, and programming to extract insights from data. Our Data Science Essentials course covers Python, data manipulation with Pandas, visualization, and machine learning fundamentals. What specific aspect would you like to learn more about?"
      } else if (
        input.toLowerCase().includes("design") ||
        input.toLowerCase().includes("ui") ||
        input.toLowerCase().includes("ux")
      ) {
        response =
          "UX/UI Design focuses on creating intuitive, user-friendly interfaces. Good design considers user needs, accessibility, and visual appeal. Our UX/UI Design Fundamentals course covers design principles, wireframing, prototyping, and usability testing. Is there a specific design concept you're curious about?"
      } else if (input.toLowerCase().includes("marketing")) {
        response =
          "Digital Marketing encompasses SEO, content marketing, social media, email campaigns, and paid advertising. Our Digital Marketing Strategy course teaches you how to create comprehensive marketing plans and measure their effectiveness. What marketing topic are you interested in?"
      } else {
        // Random response from courseQuestions array
        const randomIndex = Math.floor(Math.random() * aiResponses.courseQuestions.length)
        response = aiResponses.courseQuestions[randomIndex]
      }

      const aiMessage: Message = {
        id: Date.now().toString(),
        content: response,
        role: "assistant",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  // Update the AI chat assistant to use dark theme
  return (
    <Card className="h-[600px] flex flex-col shadow-lg border-gray-800 bg-gray-900">
      <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          AI Study Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto p-4 bg-gray-900">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex gap-3 max-w-[80%] ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                <Avatar
                  className={
                    message.role === "assistant"
                      ? "bg-gray-800 border border-gray-700"
                      : "bg-blue-900 border border-blue-800"
                  }
                >
                  {message.role === "assistant" ? (
                    <>
                      <AvatarFallback className="bg-gray-800 text-blue-400">AI</AvatarFallback>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    </>
                  ) : (
                    <>
                      <AvatarFallback className="bg-blue-900">
                        <User className="h-4 w-4 text-blue-300" />
                      </AvatarFallback>
                    </>
                  )}
                </Avatar>
                <div
                  className={`rounded-lg p-3 ${
                    message.role === "assistant"
                      ? "bg-gray-800 border border-gray-700 text-gray-200"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true, // Ensure consistent 12-hour format
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-[80%]">
                <Avatar className="bg-gray-800 border border-gray-700">
                  <AvatarFallback className="bg-gray-800 text-blue-400">AI</AvatarFallback>
                  <AvatarImage src="/placeholder.svg?height=40&width=40" />
                </Avatar>
                <div className="rounded-lg p-3 bg-gray-800 border border-gray-700">
                  <div className="flex space-x-1">
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </CardContent>
      <CardFooter className="border-t border-gray-800 p-3 bg-gray-900">
        <form onSubmit={handleSendMessage} className="flex w-full gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0 border-gray-700 text-blue-400 hover:bg-gray-800 hover:text-blue-300"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Ask about your course materials..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border-gray-700 bg-gray-800 text-white focus-visible:ring-blue-500"
          />
          <Button type="submit" className="shrink-0 bg-blue-600 hover:bg-blue-700" disabled={!input.trim() || isTyping}>
            <Sparkles className="h-4 w-4 mr-2" />
            Ask AI
          </Button>
        </form>
      </CardFooter>
    </Card>
  )
}
