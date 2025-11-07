"use client"

import { useState } from "react"
import { Edit2, Trash2 } from "lucide-react"

const allBookings = [
  {
    id: 1,
    customer: "John Smith",
    email: "john@example.com",
    service: "Fade Cut",
    barber: "Marcus Johnson",
    date: "2024-11-15",
    time: "2:00 PM",
    price: "$45",
    status: "Confirmed",
  },
  {
    id: 2,
    customer: "Alex Brown",
    email: "alex@example.com",
    service: "Beard Trim",
    barber: "James Rodriguez",
    date: "2024-11-15",
    time: "3:30 PM",
    price: "$25",
    status: "Confirmed",
  },
  {
    id: 3,
    customer: "Mike Davis",
    email: "mike@example.com",
    service: "Classic Haircut",
    barber: "David Chen",
    date: "2024-11-15",
    time: "4:00 PM",
    price: "$35",
    status: "Confirmed",
  },
  {
    id: 4,
    customer: "Sarah Johnson",
    email: "sarah@example.com",
    service: "Full Grooming",
    barber: "Carlos Mendez",
    date: "2024-11-16",
    time: "10:00 AM",
    price: "$75",
    status: "Pending",
  },
  {
    id: 5,
    customer: "Tom Wilson",
    email: "tom@example.com",
    service: "Design Cut",
    barber: "Alex Thompson",
    date: "2024-11-16",
    time: "2:00 PM",
    price: "$50",
    status: "Pending",
  },
]

export default function AdminBookings() {
  const [filter, setFilter] = useState("all")

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Manage Bookings</h2>
          <p className="opacity-70">View and manage all customer bookings</p>
        </div>
        <button className="px-4 py-2 bg-primary text-background rounded-lg font-medium hover:bg-secondary">
          Add Booking
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {["all", "confirmed", "pending", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg capitalize text-sm font-medium transition-colors ${
              filter === f ? "bg-primary text-background" : "border border-border hover:bg-muted"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 font-semibold">Service</th>
                <th className="text-left py-3 px-4 font-semibold">Barber</th>
                <th className="text-left py-3 px-4 font-semibold">Date & Time</th>
                <th className="text-left py-3 px-4 font-semibold">Price</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-border hover:bg-muted/30">
                  <td className="py-3 px-4">
                    <p className="font-medium">{booking.customer}</p>
                    <p className="text-xs opacity-70">{booking.email}</p>
                  </td>
                  <td className="py-3 px-4">{booking.service}</td>
                  <td className="py-3 px-4">{booking.barber}</td>
                  <td className="py-3 px-4">
                    <p>{booking.date}</p>
                    <p className="text-xs opacity-70">{booking.time}</p>
                  </td>
                  <td className="py-3 px-4 font-semibold">{booking.price}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        booking.status === "Confirmed"
                          ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200"
                          : "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button className="p-1 hover:bg-muted rounded">
                        <Edit2 size={16} className="opacity-70" />
                      </button>
                      <button className="p-1 hover:bg-destructive/10 rounded">
                        <Trash2 size={16} className="opacity-70 text-destructive" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
