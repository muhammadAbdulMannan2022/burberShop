import BarberCard from "@/components/cards/barber-card"

const barbers = [
  {
    id: 1,
    name: "Marcus Johnson",
    specialty: "Fade Specialist",
    image: "/professional-barber-marcus.jpg",
  },
  {
    id: 2,
    name: "David Chen",
    specialty: "Classic Cuts Expert",
    image: "/professional-barber-david.jpg",
  },
  {
    id: 3,
    name: "James Rodriguez",
    specialty: "Beard Master",
    image: "/professional-barber-james.jpg",
  },
]

export default function FeaturedBarbers() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Barbers</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">Expert barbers with years of experience</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {barbers.map((barber) => (
            <BarberCard key={barber.id} {...barber} />
          ))}
        </div>
      </div>
    </section>
  )
}
