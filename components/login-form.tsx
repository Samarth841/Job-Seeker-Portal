"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LucideLogIn, LucideUserPlus } from "lucide-react"

export default function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login process
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to course registration page after login
      router.push("/courses")
    }, 1500)
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate registration process
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to course registration page after registration
      router.push("/courses")
    }, 1500)
  }

  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2 bg-gray-900">
        <TabsTrigger value="login" className="data-[state=active]:bg-gray-800">
          Login
        </TabsTrigger>
        <TabsTrigger value="register" className="data-[state=active]:bg-gray-800">
          Create Account
        </TabsTrigger>
      </TabsList>

      {/* Login Form */}
      <TabsContent value="login" className="space-y-4 pt-4">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-gray-300">
              Username
            </Label>
            <Input
              id="username"
              placeholder="Enter your username"
              className="bg-gray-900 border-gray-700 focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-300">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="bg-gray-900 border-gray-700 focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <Link href="#" className="text-sm text-blue-400 hover:text-blue-300">
              Forgot password?
            </Link>
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
            ) : (
              <LucideLogIn className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            )}
            <span>{isLoading ? "Signing In..." : "Sign In"}</span>
          </Button>
        </form>
      </TabsContent>

      {/* Registration Form */}
      <TabsContent value="register" className="space-y-4 pt-4">
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="new-username" className="text-gray-300">
              Username
            </Label>
            <Input
              id="new-username"
              placeholder="Choose a username"
              className="bg-gray-900 border-gray-700 focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-300">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="bg-gray-900 border-gray-700 focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password" className="text-gray-300">
              Password
            </Label>
            <Input
              id="new-password"
              type="password"
              placeholder="Create a password"
              className="bg-gray-900 border-gray-700 focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
            ) : (
              <LucideUserPlus className="h-4 w-4 group-hover:scale-110 transition-transform" />
            )}
            <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  )
}
