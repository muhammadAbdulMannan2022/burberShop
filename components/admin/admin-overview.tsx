import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react"

const stats = [
  { label: "Total Revenue", value: "$12,450", change: "+12.5%", icon: DollarSign },
  { label: "Total Bookings", value: "284", change: "+8.2%", icon: Calendar },
  { label: "Active Barbers", value: "6", change: "No change", icon: Users },
  { label: "Avg Rating", value: "4.8/5", change: "+0.2", icon: TrendingUp },
]

const recentBookings = [
  {
    id: 1,
    customer: "John Smith",
    service: "Fade Cut",
    barber: "Marcus Johnson",
    time: "2:00 PM",
    status: "Completed",
  },
  {
    id: 2,
    customer: "Alex Brown",
    service: "Beard Trim",
    barber: "James Rodriguez",
    time: "3:30 PM",
    status: "In Progress",
  },
  {
    id: 3,
    customer: "Mike Davis",
    service: "Classic Haircut",
    barber: "David Chen",
    time: "4:00 PM",
    status: "Confirmed",
  },
]

export default function AdminOverview() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <Icon size={24} className="opacity-50" />
                <span className="text-xs font-semibold text-green-600 dark:text-green-400">{stat.change}</span>
              </div>
              <p className="text-sm opacity-70 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Recent Bookings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6">Recent Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 font-semibold">Service</th>
                <th className="text-left py-3 px-4 font-semibold">Barber</th>
                <th className="text-left py-3 px-4 font-semibold">Time</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4">{booking.customer}</td>
                  <td className="py-3 px-4">{booking.service}</td>
                  <td className="py-3 px-4">{booking.barber}</td>
                  <td className="py-3 px-4">{booking.time}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        booking.status === "Completed"
                          ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200"
                          : booking.status === "In Progress"
                            ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200"
                            : "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="bg-primary text-background rounded-lg p-6 hover:bg-secondary transition-colors text-left">
          <p className="font-bold text-lg mb-1">Add New Booking</p>
          <p className="opacity-90 text-sm">Create a manual booking</p>
        </button>
        <button className="bg-muted rounded-lg p-6 hover:bg-muted/80 transition-colors text-left">
          <p className="font-bold text-lg mb-1">Add New Barber</p>
          <p className="opacity-70 text-sm">Hire a new team member</p>
        </button>
        <button className="bg-muted rounded-lg p-6 hover:bg-muted/80 transition-colors text-left">
          <p className="font-bold text-lg mb-1">View Reports</p>
          <p className="opacity-70 text-sm">Detailed analytics</p>
        </button>
      </div>
    </div>
  )
}
