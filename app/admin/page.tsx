"use client"

import { useState } from "react"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import AdminNav from "@/components/admin/admin-nav"
import AdminOverview from "@/components/admin/admin-overview"
import AdminBookings from "@/components/admin/admin-bookings"
import AdminBarbers from "@/components/admin/admin-barbers"
import AdminServices from "@/components/admin/admin-services"
import AdminAnalytics from "@/components/admin/admin-analytics"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isAdmin] = useState(true)

  if (!isAdmin) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
            <p className="opacity-70">You don't have permission to access this page.</p>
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
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="opacity-70 mt-2">Manage your barber shop operations</p>
          </div>
        </div>

        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <AdminNav activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {activeTab === "overview" && <AdminOverview />}
              {activeTab === "bookings" && <AdminBookings />}
              {activeTab === "barbers" && <AdminBarbers />}
              {activeTab === "services" && <AdminServices />}
              {activeTab === "analytics" && <AdminAnalytics />}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
