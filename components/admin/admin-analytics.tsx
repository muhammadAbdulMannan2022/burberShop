import { Users, Calendar, DollarSign, Clock } from "lucide-react"

const analytics = [
  { label: "Monthly Revenue", value: "$12,450", growth: "+12.5%", icon: DollarSign },
  { label: "Total Customers", value: "487", growth: "+8.2%", icon: Users },
  { label: "Bookings This Month", value: "284", growth: "+15.3%", icon: Calendar },
  { label: "Avg Service Time", value: "35 min", growth: "-2.1%", icon: Clock },
]

export default function AdminAnalytics() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Analytics & Reports</h2>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analytics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.label} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <Icon size={24} className="opacity-50" />
                <span className="text-xs font-semibold text-green-600 dark:text-green-400">{metric.growth}</span>
              </div>
              <p className="text-sm opacity-70 mb-2">{metric.label}</p>
              <p className="text-3xl font-bold">{metric.value}</p>
            </div>
          )
        })}
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-bold mb-6">Revenue Trend</h3>
        <div className="h-64 bg-muted/30 rounded flex items-center justify-center">
          <p className="opacity-50">Chart visualization would go here</p>
        </div>
      </div>

      {/* Top Services */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Top Services</h3>
        <div className="space-y-4">
          {[
            { name: "Fade Cut", bookings: 234 },
            { name: "Classic Haircut", bookings: 156 },
            { name: "Design Line", bookings: 203 },
          ].map((service, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="font-medium">{service.name}</span>
              <div className="flex items-center gap-3">
                <div className="w-48 bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{
                      width: `${(service.bookings / 234) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-sm font-semibold">{service.bookings}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
