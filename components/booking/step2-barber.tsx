"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Check } from "lucide-react";

const barbers = [
  {
    id: 1,
    name: "Marcus Johnson",
    specialty: "Fade Specialist",
    image: "/professional-barber-marcus.jpg",
    rating: 4.9,
    reviews: 128,
  },
  {
    id: 2,
    name: "David Chen",
    specialty: "Classic Cuts Expert",
    image: "/professional-barber-david.jpg",
    rating: 4.8,
    reviews: 95,
  },
  {
    id: 3,
    name: "James Rodriguez",
    specialty: "Beard Master",
    image: "/professional-barber-james.jpg",
    rating: 4.9,
    reviews: 112,
  },
  {
    id: 4,
    name: "Alex Thompson",
    specialty: "Design Cuts Expert",
    image: "/professional-barber-marcus.jpg",
    rating: 4.7,
    reviews: 87,
  },
  {
    id: 5,
    name: "Carlos Mendez",
    specialty: "All-Around Master",
    image: "/professional-barber-david.jpg",
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 6,
    name: "Ryan Smith",
    specialty: "Kids Specialist",
    image: "/professional-barber-james.jpg",
    rating: 4.8,
    reviews: 102,
  },
];

interface BookingStep2BarberProps {
  onNext: (data: any) => void;
  onBack: () => void;
  selectedBarberId?: number | null;
}

export default function BookingStep2Barber({
  onNext,
  onBack,
  selectedBarberId,
}: BookingStep2BarberProps) {
  const [selected, setSelected] = useState(selectedBarberId || null);

  const handleContinue = () => {
    if (selected) {
      onNext({ barber: selected });
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Choose Your Barber</h2>
        <p className="opacity-70">Select from our experienced team</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {barbers.map((barber) => (
          <button
            key={barber.id}
            onClick={() => setSelected(barber.id)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selected === barber.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex gap-4">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={barber.image || "/placeholder.svg"}
                  alt={barber.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-grow">
                <h3 className="font-semibold mb-1">{barber.name}</h3>
                <p className="text-sm opacity-70 mb-2">{barber.specialty}</p>
                <div className="flex items-center gap-2 text-sm">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{barber.rating}</span>
                  <span className="opacity-70">({barber.reviews})</span>
                </div>
              </div>
              {selected === barber.id && (
                <Check size={24} className="text-primary flex-shrink-0" />
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!selected}
          className="flex-grow py-3 bg-primary text-background rounded-lg font-semibold hover:cursor-pointer disabled:opacity-50 transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
