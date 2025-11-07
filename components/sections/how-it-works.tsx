import { Calendar, User, Scissors, CreditCard } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    title: "Choose Date & Time",
    description: "Pick your preferred date and time slot",
  },
  {
    icon: User,
    title: "Select Barber",
    description: "Pick your favorite barber",
  },
  {
    icon: Scissors,
    title: "Choose Service",
    description: "Select the service you want",
  },
  {
    icon: CreditCard,
    title: "Confirm & Pay",
    description: "Complete payment securely",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-gray">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">Four simple steps to book your perfect appointment</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <Icon className="text-background" size={32} />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm opacity-70">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
