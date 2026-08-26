"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { AlertCircle, Bot, Check, Copy, RotateCcw, Send, Sparkles, User } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

 type Message = { id: string; content: string; role: "user" | "assistant"; timestamp: Date }

const starterPrompts = [
  "Explain a difficult concept",
  "Create a study plan",
  "Prepare interview questions",
]

const responses = [
  "I can break complex ideas into clear, practical steps. Tell me the topic, your current level, and what you need to accomplish.",
  "A focused study plan works best when it has one goal, short practice blocks, and a quick review at the end. What are you preparing for?",
  "For interview prep, I can help you practice behavioral answers, technical questions, and a confident introduction tailored to the role.",
]

function getResponse(prompt: string) {
  const normalized = prompt.toLowerCase()
  if (normalized.includes("web") || normalized.includes("development")) return "Web development combines structure, styling, and behavior. Start with semantic HTML, use CSS for layout and visual hierarchy, then add JavaScript for interaction. I can walk through any part with an example."
  if (normalized.includes("data") || normalized.includes("science")) return "Data science turns raw information into decisions through statistics, programming, visualization, and machine learning. A strong learning path starts with Python and data cleaning before modeling."
  if (normalized.includes("design") || normalized.includes("ui") || normalized.includes("ux")) return "Good UX/UI design starts with understanding user goals, then making the next action obvious. Accessibility, hierarchy, and quick feedback matter as much as visual polish."
  return responses[prompt.length % responses.length]
}

export default function AiChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([{ id: "welcome", content: "Hello! I’m your AI study assistant. Ask me anything about your courses, career goals, or interview preparation.", role: "assistant", timestamp: new Date() }])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current) }
  }, [messages])

  const sendMessage = (prompt: string) => {
    const trimmed = prompt.trim()
    if (!trimmed || isTyping) return
    const submittedAt = new Date()
    setMessages((current) => [...current, { id: `user-${submittedAt.getTime()}`, content: trimmed, role: "user", timestamp: submittedAt }])
    setInput("")
    setIsTyping(true)
    timeoutRef.current = setTimeout(() => {
      setMessages((current) => [...current, { id: `assistant-${Date.now()}`, content: getResponse(trimmed), role: "assistant", timestamp: new Date() }])
      setIsTyping(false)
      timeoutRef.current = null
    }, 850)
  }

  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); sendMessage(input) }
  const resetChat = () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setIsTyping(false); setMessages([{ id: "welcome", content: "Hello! I’m your AI study assistant. Ask me anything about your courses, career goals, or interview preparation.", role: "assistant", timestamp: new Date() }]) }
  const copyMessage = async (message: Message) => { await navigator.clipboard?.writeText(message.content); setCopiedId(message.id); setTimeout(() => setCopiedId(null), 1400) }

  return (
    <Card className="flex min-h-[560px] flex-col overflow-hidden border-border/80 bg-card/80 shadow-2xl shadow-black/20 lg:min-h-[620px]">
      <CardHeader className="flex-row items-center justify-between border-b border-border/70 bg-secondary/60 px-5 py-4">
        <div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary"><Bot /></div><div><CardTitle className="text-base">AI Study Assistant</CardTitle><p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><span className="size-1.5 rounded-full bg-primary" />Ready to help</p></div></div>
        <Button variant="ghost" size="sm" onClick={resetChat} className="text-muted-foreground hover:text-foreground"><RotateCcw data-icon="inline-start" />New chat</Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="flex flex-col gap-5">
          {messages.map((message) => <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
            <Avatar className="size-8 shrink-0 border border-border"><AvatarFallback className={message.role === "assistant" ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"}>{message.role === "assistant" ? <Bot /> : <User />}</AvatarFallback></Avatar>
            <div className={`group max-w-[82%] rounded-2xl px-4 py-3 ${message.role === "assistant" ? "rounded-tl-sm border border-border bg-secondary/70" : "rounded-tr-sm bg-primary text-primary-foreground"}`}><p className="text-sm leading-6">{message.content}</p><div className="mt-2 flex items-center justify-between gap-4 text-[11px] opacity-60"><span>{message.timestamp.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>{message.role === "assistant" && <button onClick={() => copyMessage(message)} className="inline-flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100" aria-label="Copy response">{copiedId === message.id ? <Check /> : <Copy />} {copiedId === message.id ? "Copied" : "Copy"}</button>}</div></div>
          </div>)}
          {isTyping && <div className="flex items-center gap-3"><Avatar className="size-8 border border-border"><AvatarFallback className="bg-primary/15 text-primary"><Bot /></AvatarFallback></Avatar><div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-border bg-secondary/70 px-4 py-4" aria-label="AI is thinking"><span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-.3s]" /><span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-.15s]" /><span className="size-1.5 animate-bounce rounded-full bg-primary" /></div></div>}
          <div ref={messagesEndRef} />
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-3 border-t border-border/70 bg-secondary/30 p-4">
        <div className="flex flex-wrap gap-2">{starterPrompts.map((prompt) => <Button key={prompt} type="button" variant="outline" size="sm" disabled={isTyping} onClick={() => sendMessage(prompt)} className="rounded-full bg-background/50 text-xs"><Sparkles data-icon="inline-start" />{prompt}</Button>)}</div>
        <form onSubmit={handleSubmit} className="flex gap-2"><label htmlFor="ai-prompt" className="sr-only">Ask your AI study assistant</label><Input id="ai-prompt" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about your course materials..." disabled={isTyping} className="h-11 bg-background/70" /><Button type="submit" size="icon" disabled={!input.trim() || isTyping} aria-label="Send message" className="size-11"><Send data-icon="inline-start" /></Button></form><p className="flex items-center gap-1.5 text-[11px] text-muted-foreground"><AlertCircle />AI responses are a study aid. Check important details with your course materials.</p>
      </CardFooter>
    </Card>
  )
}
