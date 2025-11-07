"use client"

import { LayoutDashboard, Calendar, Users, Package, BarChart3, LogOut } from "lucide-react"
import Link from "next/link"

interface AdminNavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function AdminNav({ activeTab, setActiveTab }: AdminNavProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "barbers", label: "Barbers", icon: Users },
    { id: "services", label: "Services", icon: Package },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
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
