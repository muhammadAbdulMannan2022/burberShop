"use client"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"

const upcomingBookings = [
  {
    id: 1,
    service: "Fade Cut",
    barber: "Marcus Johnson",
    barberImage: "/professional-barber-marcus.jpg",
    date: "2024-11-15",
    time: "2:00 PM",
    status: "Confirmed",
  },
  {
    id: 2,
    service: "Beard Trim",
    barber: "James Rodriguez",
    barberImage: "/professional-barber-james.jpg",
    date: "2024-11-20",
    time: "4:30 PM",
    status: "Confirmed",
  },
]

const stats = [
  { label: "Total Bookings", value: "12" },
  { label: "Loyalty Points", value: "450" },
  { label: "Member Since", value: "2023" },
]

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-6">
            <p className="text-sm opacity-70 mb-2">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Upcoming Bookings */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Upcoming Appointments</h2>
          <Link
            href="/dashboard"
            onClick={() => {}}
            className="text-primary hover:text-secondary text-sm font-medium flex items-center gap-2"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="space-y-4">
          {upcomingBookings.map((booking) => (
            <div key={booking.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold mb-1">{booking.service}</h3>
                  <p className="opacity-70">With {booking.barber}</p>
                </div>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 text-xs font-semibold rounded-full">
                  {booking.status}
                </span>
              </div>

              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="opacity-70" />
                  <span>{new Date(booking.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="opacity-70" />
                  <span>{booking.time}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex gap-2">
                <button className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                  Reschedule
                </button>
                <button className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors text-destructive">
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/booking"
          className="bg-primary text-background rounded-lg p-6 hover:bg-secondary transition-colors"
        >
          <p className="font-bold text-lg mb-1">Book an Appointment</p>
          <p className="opacity-90 text-sm">Schedule your next visit</p>
        </Link>
        <Link href="/barbers" className="bg-muted rounded-lg p-6 hover:bg-muted/80 transition-colors">
          <p className="font-bold text-lg mb-1">Browse Barbers</p>
          <p className="opacity-70 text-sm">Meet our team</p>
        </Link>
      </div>
    </div>
  )
}
