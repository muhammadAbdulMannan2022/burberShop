"use client"

import { useState } from "react"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import DashboardNav from "@/components/dashboard/dashboard-nav"
import DashboardOverview from "@/components/dashboard/dashboard-overview"
import DashboardBookings from "@/components/dashboard/dashboard-bookings"
import DashboardProfile from "@/components/dashboard/dashboard-profile"
import DashboardPreferences from "@/components/dashboard/dashboard-preferences"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isLoggedIn] = useState(true)

  if (!isLoggedIn) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Please log in to access your dashboard</h1>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="border-b border-border">
          <div className="container py-8">
            <h1 className="text-4xl font-bold">My Dashboard</h1>
            <p className="opacity-70 mt-2">Manage your bookings and account settings</p>
          </div>
        </div>

        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <DashboardNav activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {activeTab === "overview" && <DashboardOverview />}
              {activeTab === "bookings" && <DashboardBookings />}
              {activeTab === "profile" && <DashboardProfile />}
              {activeTab === "preferences" && <DashboardPreferences />}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
