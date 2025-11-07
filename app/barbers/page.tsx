import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import BarberCard from "@/components/cards/barber-card";
import { Star } from "lucide-react";

const barbers = [
  {
    id: 1,
    name: "Marcus Johnson",
    specialty: "Fade Specialist",
    image: "/professional-barber-marcus.jpg",
    rating: 4.9,
    reviews: 128,
    experience: "8 years",
    description: "Expert in modern fade techniques and precision cuts.",
  },
  {
    id: 2,
    name: "David Chen",
    specialty: "Classic Cuts Expert",
    image: "/professional-barber-david.jpg",
    rating: 4.8,
    reviews: 95,
    experience: "10 years",
    description: "Specializes in timeless classic cuts and styling.",
  },
  {
    id: 3,
    name: "James Rodriguez",
    specialty: "Beard Master",
    image: "/professional-barber-james.jpg",
    rating: 4.9,
    reviews: 112,
    experience: "7 years",
    description: "Expert beard grooming and maintenance specialist.",
  },
  {
    id: 4,
    name: "Alex Thompson",
    specialty: "Design Cuts Expert",
    image: "/professional-barber-david.jpg",
    rating: 4.7,
    reviews: 87,
    experience: "6 years",
    description: "Creative designs and artistic barber work.",
  },
  {
    id: 5,
    name: "Carlos Mendez",
    specialty: "All-Around Master",
    image: "/professional-barber-david.jpg",
    rating: 4.9,
    reviews: 156,
    experience: "12 years",
    description: "Versatile barber skilled in all cutting techniques.",
  },
  {
    id: 6,
    name: "Ryan Smith",
    specialty: "Kids Specialist",
    image: "/professional-barber-david.jpg",
    rating: 4.8,
    reviews: 102,
    experience: "5 years",
    description: "Patient and friendly barber great with children.",
  },
];

export default function BarbersPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="container py-16 md:py-24">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Barbers</h1>
            <p className="text-lg opacity-70 max-w-2xl">
              Meet our experienced team of professional barbers ready to give
              you the perfect cut.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-primary text-background rounded-lg text-sm font-medium hover:bg-secondary">
              All
            </button>
            <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted">
              Fade Specialist
            </button>
            <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted">
              Classic Cuts
            </button>
            <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted">
              Beard Master
            </button>
          </div>

          {/* Barbers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {barbers.map((barber) => (
              <div key={barber.id} className="group">
                <BarberCard {...barber} />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
