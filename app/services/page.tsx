import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import ServiceCard from "@/components/cards/service-card"

const allServices = [
  {
    id: 1,
    name: "Classic Haircut",
    duration: "30 min",
    price: "$35",
    description: "Traditional barber cut with precision and style",
  },
  {
    id: 2,
    name: "Fade Cut",
    duration: "40 min",
    price: "$45",
    description: "Modern fade cut with clean lines and sharp edges",
  },
  {
    id: 3,
    name: "Beard Trim",
    duration: "20 min",
    price: "$25",
    description: "Shape and trim your beard to perfection",
  },
  {
    id: 4,
    name: "Full Grooming",
    duration: "60 min",
    price: "$75",
    description: "Haircut, beard trim, and styling package",
  },
  {
    id: 5,
    name: "Hair Coloring",
    duration: "50 min",
    price: "$55",
    description: "Professional hair coloring and touch-ups",
  },
  {
    id: 6,
    name: "Shampoo & Massage",
    duration: "20 min",
    price: "$20",
    description: "Relaxing scalp massage with premium shampoo",
  },
  {
    id: 7,
    name: "Design Line",
    duration: "15 min",
    price: "$15",
    description: "Precision line design for your haircut",
  },
  {
    id: 8,
    name: "Eyebrow Trim",
    duration: "10 min",
    price: "$10",
    description: "Professional eyebrow shaping and trimming",
  },
]

export default function Services() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background">
        <div className="container py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Services</h1>
            <p className="text-lg opacity-70">Choose from our complete range of professional barber services</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allServices.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
