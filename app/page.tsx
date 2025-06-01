"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import LoginForm from "@/components/login-form"
import OpportunitiesList from "@/components/opportunities-list"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-black">
      {/* Image Section (60%) */}
      <div className="relative w-full md:w-3/5 bg-gradient-to-br from-gray-900 to-black">
        <div className="absolute inset-0 bg-blue-500/5 backdrop-blur-sm"></div>
        <div className="relative h-full flex flex-col">
          {/* Logo and Navigation */}
          <header className="flex justify-between items-center p-6">
            <nav className="flex space-x-2">
              <Button variant="default" className="bg-blue-700 hover:bg-blue-800">
                Home
              </Button>
              <Link href="/about-us">
                <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800">
                  About Us
                </Button>
              </Link>
            </nav>
            <div className="flex items-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/job-UvFN1XAEhNf1e4wSdWuCqWIanRj5d7.webp"
                alt="Career Glimpse Logo"
                width={120}
                height={40}
                className="object-contain"
              />
            </div>
          </header>

          {/* Main Image Content */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/job-UvFN1XAEhNf1e4wSdWuCqWIanRj5d7.webp"
                alt="Job Seeker Illustration"
                width={600}
                height={500}
                className="object-contain drop-shadow-xl animate-float"
                priority
              />
              <div className="mt-8 space-y-4">
                <h1 className="text-4xl font-bold text-white animate-fadeIn">Find Your Dream Job</h1>
                <p className="text-lg text-gray-300 animate-fadeIn animation-delay-200">
                  Connect with top employers and discover opportunities that match your skills and aspirations.
                </p>
                <Button
                  className="bg-blue-700 hover:bg-blue-800 animate-fadeIn animation-delay-300"
                  onClick={() => (document.getElementById("opportunities-dialog") as HTMLDialogElement | null)?.showModal()}
                >
                  Explore Opportunities
                </Button>

                <dialog id="opportunities-dialog" className="modal backdrop:bg-black/50 backdrop:backdrop-blur-sm">
                  <OpportunitiesList />
                </dialog>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Section (40%) */}
      <div className="w-full md:w-2/5 bg-black flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="mt-2 text-gray-400">Sign in to access your job seeker account</p>
          </div>

          <LoginForm />
        </div>
      </div>
    </div>
  )
}
