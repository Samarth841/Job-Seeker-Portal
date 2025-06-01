"use client"

import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function AboutContent() {
  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardContent className="p-6">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <div className="flex flex-col md:flex-row gap-6 mb-4">
              <div className="md:w-1/2">
                <Image
                  src="/Mission.jpg"
                  alt="Career Glimpse Mission"
                  width={500}
                  height={300}
                  className="rounded-lg border border-gray-700"
                />
              </div>
              <div className="md:w-1/2">
                <p className="text-gray-300">
                  At Career Glimpse, we're on a mission to transform how people prepare for and advance in their
                  careers. We believe that everyone deserves access to high-quality education that leads directly to
                  meaningful employment opportunities.
                </p>
                {/* Additional mission text */}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
            <p className="text-gray-300">
              Career Glimpse was founded in 2018 with a simple idea: to create a platform that bridges the gap between
              education and employment. We started with a small team of passionate educators and industry professionals
              who wanted to make a difference in how people learn and find jobs.
            </p>
            <p className="text-gray-300 mt-4">
              Today, we've grown to serve over 25,000 students worldwide, with a placement rate of 87% for our
              graduates. Our comprehensive curriculum is designed with input from industry leaders to ensure you learn
              skills that employers actually need.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
            <p className="text-gray-300">
              Email: info@careerglimpse.com
              <br />
              Phone: +1 (555) 123-4567
              <br />
              Address: 123 Innovation Way, San Francisco, CA 94103
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
