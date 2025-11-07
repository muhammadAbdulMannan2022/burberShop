"use client"

import { Calendar, History, User, Settings, LogOut } from "lucide-react"
import Link from "next/link"

interface DashboardNavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function DashboardNav({ activeTab, setActiveTab }: DashboardNavProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: Calendar },
    { id: "bookings", label: "My Bookings", icon: History },
    { id: "profile", label: "Profile", icon: User },
    { id: "preferences", label: "Preferences", icon: Settings },
  ]

  return (
    <div className="space-y-2">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
            activeTab === id ? "bg-primary text-background font-semibold" : "hover:bg-muted text-foreground"
          }`}
        >
          <Icon size={20} />
          <span>{label}</span>
        </button>
      ))}

      <div className="pt-4 border-t border-border">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted text-foreground transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  )
}
