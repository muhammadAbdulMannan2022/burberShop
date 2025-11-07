// app/barbers/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, ArrowBigLeft } from "lucide-react";

// ---------------------------------------------------------------------
// 1. Barber data (keys are **strings** because URL params are strings)
// ---------------------------------------------------------------------
const barbersData = {
  "1": {
    name: "Marcus Johnson",
    specialty: "Fade Specialist",
    image: "/professional-barber-marcus.jpg",
    rating: 4.9,
    reviews: 128,
    experience: "8 years",
    description:
      "Expert in modern fade techniques and precision cuts. Marcus has been perfecting his craft for over 8 years and is known for his attention to detail and ability to create clean, sharp lines.",
    bio: "Marcus started his barber journey during college and quickly fell in love with the art. He specializes in contemporary fades and has trained under some of the industry's best. His clients love his friendly demeanor and consistent quality.",
    services: [
      "Classic Fade",
      "Bald Fade",
      "Temp Fade",
      "Low/Mid/High Fade",
      "Beard Trim",
    ],
    availability: [
      "Monday - Friday: 10am - 7pm",
      "Saturday: 9am - 5pm",
      "Sunday: Closed",
    ],
    prices: { fade: "$25-35", beard: "$15", haircut: "$20-30" },
  },
  "2": {
    name: "David Chen",
    specialty: "Classic Cuts Expert",
    image: "/professional-barber-david.jpg",
    rating: 4.8,
    reviews: 95,
    experience: "10 years",
    description:
      "Specializes in timeless classic cuts and styling. David brings traditional barber techniques combined with modern sensibility to create timeless looks.",
    bio: "With 10 years in the industry, David is known for his versatility and professionalism. He studied barber craft abroad and brings international techniques to his work.",
    services: [
      "Classic Haircut",
      "Pompadour",
      "Slicked Back",
      "Side Part",
      "Styling",
    ],
    availability: [
      "Monday - Friday: 11am - 8pm",
      "Saturday: 10am - 6pm",
      "Sunday: 12pm - 4pm",
    ],
    prices: { cut: "$25", styling: "$10", beard: "$15" },
  },
  "3": {
    name: "James Rodriguez",
    specialty: "Beard Master",
    image: "/professional-barber-james.jpg",
    rating: 4.9,
    reviews: 112,
    experience: "7 years",
    description:
      "Expert beard grooming and maintenance specialist. James is passionate about beard care and can help you grow and maintain the perfect beard.",
    bio: "James is dedicated to the art of beard grooming. He uses premium products and traditional techniques to ensure your beard looks and feels its best.",
    services: [
      "Beard Trim",
      "Beard Shape-up",
      "Beard Styling",
      "Facial Hair Design",
      "Straight Razor Shave",
    ],
    availability: [
      "Monday - Thursday: 10am - 7pm",
      "Friday - Saturday: 9am - 8pm",
      "Sunday: Closed",
    ],
    prices: {
      "beard-trim": "$20-25",
      "straight-razor": "$30",
      "full-service": "$40",
    },
  },
  "4": {
    name: "Alex Thompson",
    specialty: "Design Cuts Expert",
    image: "/professional-barber-david.jpg",
    rating: 4.7,
    reviews: 87,
    experience: "6 years",
    description:
      "Creative designs and artistic barber work. Alex excels at creating unique, artistic designs that express individual style.",
    bio: "Alex is a creative barber who loves pushing artistic boundaries. Specializes in geometric designs and custom haircut patterns.",
    services: [
      "Design Cuts",
      "Geometric Patterns",
      "Line Work",
      "Creative Fades",
      "Custom Designs",
    ],
    availability: ["Tuesday - Saturday: 12pm - 8pm", "Sunday - Monday: Closed"],
    prices: { design: "$35-50", custom: "$40-60" },
  },
  "5": {
    name: "Carlos Mendez",
    specialty: "All-Around Master",
    image: "/professional-barber-carlos.jpg",
    rating: 4.9,
    reviews: 156,
    experience: "12 years",
    description:
      "Versatile barber skilled in all cutting techniques. Carlos is our most experienced barber and can handle any style request.",
    bio: "With 12 years of experience, Carlos has mastered every barber technique. He's trained multiple barbers and is known for his mentorship and expertise.",
    services: [
      "All Cuts",
      "Beard Grooming",
      "Styling",
      "Training",
      "Consultation",
    ],
    availability: [
      "Monday - Friday: 9am - 9pm",
      "Saturday: 8am - 6pm",
      "Sunday: 10am - 5pm",
    ],
    prices: { standard: "$25-35", premium: "$40-50" },
  },
  "6": {
    name: "Ryan Smith",
    specialty: "Kids Specialist",
    image: "/professional-barber-james.jpg",
    rating: 4.8,
    reviews: 102,
    experience: "5 years",
    description:
      "Patient and friendly barber great with children. Ryan has a special gift for working with kids and making them comfortable.",
    bio: "Ryan loves working with kids and has a natural ability to make them feel at ease. He specializes in family haircuts and is great with all ages.",
    services: [
      "Kids Haircuts",
      "Family Cuts",
      "First Haircuts",
      "Buzz Cuts",
      "Creative Kids Styles",
    ],
    availability: ["Monday - Saturday: 10am - 6pm", "Sunday: 11am - 4pm"],
    prices: { kids: "$15-20", family: "$20-30" },
  },
} as const;

// ---------------------------------------------------------------------
// 2. Page component – uses useParams()
// ---------------------------------------------------------------------
export default function BarberProfilePage() {
  const params = useParams();
  const id = params.id as string | undefined; // <-- your requested line

  // -----------------------------------------------------------------
  // 3. Guard: id missing or not in data → Not-found UI
  // -----------------------------------------------------------------
  if (!id || !(id in barbersData)) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3 text-foreground">
              Barber Not Found
            </h1>
            <p className="text-muted-foreground mb-6">
              Sorry, we couldn’t find a barber with ID{" "}
              <code className="bg-muted px-1 rounded">{id ?? "—"}</code>.
            </p>
            <Link
              href="/barbers"
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-medium"
            >
              Back to All Barbers
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // -----------------------------------------------------------------
  // 4. Safe lookup (TypeScript now knows the key is valid)
  // -----------------------------------------------------------------
  const barber = barbersData[id as keyof typeof barbersData];

  // -----------------------------------------------------------------
  // 5. Render the profile
  // -----------------------------------------------------------------
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* ---------- Hero ---------- */}
        <div className="border-b border-border">
          <div className="container py-8">
            <Link
              href="/barbers"
              className="text-primary text-sm font-medium mb-8 flex items-center gap-3 border w-fit p-2 rounded-md"
            >
              <ArrowBigLeft />
              Back to Barbers
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Photo */}
              <div className="md:col-span-1">
                <div className="relative rounded-lg overflow-hidden aspect-square mb-4 shadow-lg">
                  <Image
                    src={barber.image || "/placeholder.svg"}
                    alt={barber.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Info */}
              <div className="md:col-span-2 flex flex-col justify-center">
                <h1 className="text-4xl font-bold mb-2">{barber.name}</h1>
                <p className="text-lg opacity-70 mb-4">{barber.specialty}</p>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Star
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span className="text-lg font-semibold">
                      {barber.rating}
                    </span>
                    <span className="opacity-70">
                      ({barber.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={20} className="text-primary" />
                    <span>{barber.experience} experience</span>
                  </div>
                </div>

                <p className="text-base opacity-90 mb-6 leading-relaxed">
                  {barber.description}
                </p>

                <Link
                  href={`/booking?barberId=${id}`}
                  className="px-6 py-3 bg-primary text-background rounded-lg font-medium transition-colors inline-block w-fit"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- About ---------- */}
        <div className="border-b border-border">
          <div className="container py-16">
            <h2 className="text-2xl font-bold mb-6">
              About {barber.name.split(" ")[0]}
            </h2>
            <p className="text-base opacity-90 leading-relaxed max-w-3xl">
              {barber.bio}
            </p>
          </div>
        </div>

        {/* ---------- Services & Pricing ---------- */}
        <div className="border-b border-border">
          <div className="container py-16">
            <h2 className="text-2xl font-bold mb-8">Services Offered</h2>

            {/* Services list (array → .map) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {barber.services.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-base">{service}</span>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <h3 className="text-xl font-semibold mb-6">Pricing</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(barber.prices).map(([key, price]) => (
                <div
                  key={key}
                  className="flex items-center justify-between p-4 bg-card rounded-lg border border-border"
                >
                  <span className="font-medium capitalize">
                    {key.replace(/-/g, " ")}
                  </span>
                  <span className="text-primary font-bold">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Availability ---------- */}
        <div>
          <div className="container py-16">
            <h2 className="text-2xl font-bold mb-8">Availability</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {barber.availability.map((slot, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border"
                >
                  <Clock size={18} className="text-primary flex-shrink-0" />
                  <span className="text-sm sm:text-base">{slot}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href={`/booking?barberId=${id}`}
                className="inline-block px-8 py-4 bg-primary text-background rounded-lg font-bold text-lg hover:bg-secondary transition-colors"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
