import ServiceCard from "@/components/cards/service-card"

const services = [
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
]

export default function FeaturedServices() {
  return (
    <section className="py-16 md:py-24 bg-gray">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">Choose from our range of professional barber services</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
