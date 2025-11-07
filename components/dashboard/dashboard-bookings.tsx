import { Download } from "lucide-react"

const bookingHistory = [
  {
    id: 1,
    service: "Fade Cut",
    barber: "Marcus Johnson",
    date: "2024-11-08",
    time: "2:00 PM",
    price: "$45",
    status: "Completed",
  },
  {
    id: 2,
    service: "Classic Haircut",
    barber: "Carlos Mendez",
    date: "2024-10-28",
    time: "10:30 AM",
    price: "$35",
    status: "Completed",
  },
  {
    id: 3,
    service: "Full Grooming",
    barber: "David Chen",
    date: "2024-10-15",
    time: "3:00 PM",
    price: "$75",
    status: "Completed",
  },
  {
    id: 4,
    service: "Beard Trim",
    barber: "James Rodriguez",
    date: "2024-10-02",
    time: "4:30 PM",
    price: "$25",
    status: "Completed",
  },
  {
    id: 5,
    service: "Design Cut",
    barber: "Alex Thompson",
    date: "2024-09-18",
    time: "11:00 AM",
    price: "$50",
    status: "Completed",
  },
]

export default function DashboardBookings() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Booking History</h2>
        <p className="opacity-70">Your past appointments and records</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-4 font-semibold text-sm">Service</th>
              <th className="text-left py-4 px-4 font-semibold text-sm">Barber</th>
              <th className="text-left py-4 px-4 font-semibold text-sm">Date</th>
              <th className="text-left py-4 px-4 font-semibold text-sm">Price</th>
              <th className="text-left py-4 px-4 font-semibold text-sm">Status</th>
              <th className="text-left py-4 px-4 font-semibold text-sm">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookingHistory.map((booking) => (
              <tr key={booking.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-4 px-4">{booking.service}</td>
                <td className="py-4 px-4">{booking.barber}</td>
                <td className="py-4 px-4">
                  <span className="text-sm">
                    {new Date(booking.date).toLocaleDateString()} at {booking.time}
                  </span>
                </td>
                <td className="py-4 px-4 font-semibold">{booking.price}</td>
                <td className="py-4 px-4">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 text-xs font-semibold rounded-full">
                    {booking.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <button className="text-primary hover:text-secondary text-sm font-medium flex items-center gap-1">
                    <Download size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-card border border-border rounded-lg text-center">
        <p className="text-sm opacity-70">Showing {bookingHistory.length} bookings</p>
      </div>
    </div>
  )
}
