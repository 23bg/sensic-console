import CustomeFooter from '@/components/custom/footer'
import { Button } from '@/components/ui/button'
import React from 'react'

export default function OrganizationProfileScreen() {
  return (

    <div className="max-w-6xl mx-auto p-6 space-y-10">
      {/* Header */}
      <div className="flex items-center gap-6">
        <img src="/logo-placeholder.png" alt="Org Logo" className="w-20 h-20 rounded-lg" />
        <div>
          <h1 className="text-2xl font-bold">Imrabo Technologies</h1>
          <p className="text-sm text-muted-foreground">Innovating Real-Time Environmental Monitoring</p>
          <div className="mt-2 flex gap-4">
            <a href="https://imrabo.com" className="text-blue-600 hover:underline">imrabo.com</a>
            <span>📍 Pune, India</span>
            <Button size="sm" variant="outline">Follow</Button>
          </div>
        </div>
      </div>

      {/* About */}
      <section>
        <h2 className="text-lg font-semibold">About</h2>
        <p className="text-sm text-gray-700 mt-2">
          Imrabo is a smart tech company focused on pollution control and AI+IoT automation systems. 
          We build scalable solutions for real-time data monitoring, analysis, and automation.
        </p>
        <ul className="mt-4 text-sm text-muted-foreground space-y-1">
          <li>🧠 Industry: AI & IoT</li>
          <li>📅 Founded: 2023</li>
          <li>👥 Team Size: 12+</li>
          <li>🏢 HQ: Pune, India</li>
        </ul>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Core Team</h2>
        <div className="flex gap-6">
          <div className="text-center">
            <img src="/prathamesh.jpg" className="w-16 h-16 rounded-full mx-auto" alt="Prathamesh" />
            <p className="text-sm font-medium mt-1">Prathamesh More</p>
            <p className="text-xs text-muted-foreground">Founder & CEO</p>
          </div>
          {/* Repeat for other team members */}
        </div>
      </section>

      {/* Projects */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold">Smart Pollution Tracker</h3>
            <p className="text-sm text-muted-foreground">IoT-enabled system with AI predictions and real-time analytics.</p>
          </div>
          <div className="border p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold">VoiceBot + Automation</h3>
            <p className="text-sm text-muted-foreground">AI assistant to control automation workflows via voice.</p>
          </div>
        </div>
      </section>
      <CustomeFooter/>
    </div>

  )
}


