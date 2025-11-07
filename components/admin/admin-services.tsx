"use client"

import { Edit2, Trash2, Plus } from "lucide-react"

const services = [
  { id: 1, name: "Classic Haircut", duration: "30 min", price: "$35", bookings: 156 },
  { id: 2, name: "Fade Cut", duration: "40 min", price: "$45", bookings: 234 },
  { id: 3, name: "Beard Trim", duration: "20 min", price: "$25", bookings: 189 },
  { id: 4, name: "Full Grooming", duration: "60 min", price: "$75", bookings: 98 },
  { id: 5, name: "Hair Coloring", duration: "50 min", price: "$55", bookings: 67 },
  { id: 6, name: "Shampoo & Massage", duration: "20 min", price: "$20", bookings: 145 },
  { id: 7, name: "Design Line", duration: "15 min", price: "$15", bookings: 203 },
  { id: 8, name: "Eyebrow Trim", duration: "10 min", price: "$10", bookings: 89 },
]

export default function AdminServices() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Manage Services</h2>
          <p className="opacity-70">View and manage available services</p>
        </div>
        <button className="px-4 py-2 bg-primary text-background rounded-lg font-medium hover:bg-secondary flex items-center gap-2">
          <Plus size={18} />
          Add Service
        </button>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 font-semibold">Service Name</th>
                <th className="text-left py-3 px-4 font-semibold">Duration</th>
                <th className="text-left py-3 px-4 font-semibold">Price</th>
                <th className="text-left py-3 px-4 font-semibold">Total Bookings</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-b border-border hover:bg-muted/30">
                  <td className="py-3 px-4 font-medium">{service.name}</td>
                  <td className="py-3 px-4">{service.duration}</td>
                  <td className="py-3 px-4 font-semibold">{service.price}</td>
                  <td className="py-3 px-4">{service.bookings}</td>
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
