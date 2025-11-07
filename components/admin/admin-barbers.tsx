"use client";

import Image from "next/image";
import { Edit2, Trash2, Plus } from "lucide-react";

const barbers = [
  {
    id: 1,
    name: "Marcus Johnson",
    specialty: "Fade Specialist",
    image: "/professional-barber-marcus.jpg",
    rating: 4.9,
    bookings: 128,
  },
  {
    id: 2,
    name: "David Chen",
    specialty: "Classic Cuts Expert",
    image: "/professional-barber-david.jpg",
    rating: 4.8,
    bookings: 95,
  },
  {
    id: 3,
    name: "James Rodriguez",
    specialty: "Beard Master",
    image: "/professional-barber-james.jpg",
    rating: 4.9,
    bookings: 112,
  },
  {
    id: 4,
    name: "Alex Thompson",
    specialty: "Design Cuts Expert",
    image: "/professional-barber-alex.jpg",
    rating: 4.7,
    bookings: 87,
  },
  {
    id: 5,
    name: "Carlos Mendez",
    specialty: "All-Around Master",
    image: "/professional-barber-carlos.jpg",
    rating: 4.9,
    bookings: 156,
  },
  {
    id: 6,
    name: "Ryan Smith",
    specialty: "Kids Specialist",
    image: "/professional-barber-david.jpg",
    rating: 4.8,
    bookings: 102,
  },
];

export default function AdminBarbers() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Manage Barbers</h2>
          <p className="opacity-70">View and manage team members</p>
        </div>
        <button className="px-4 py-2 bg-primary text-background rounded-lg font-medium hover:bg-secondary flex items-center gap-2">
          <Plus size={18} />
          Add Barber
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {barbers.map((barber) => (
          <div
            key={barber.id}
            className="bg-card border border-border rounded-lg p-6"
          >
            <div className="flex gap-4 mb-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={barber.image || "/placeholder.svg"}
                  alt={barber.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold">{barber.name}</h3>
                <p className="text-sm opacity-70">{barber.specialty}</p>
                <div className="flex gap-4 mt-1 text-xs">
                  <span>★ {barber.rating}</span>
                  <span>{barber.bookings} bookings</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 px-3 py-2 border border-border rounded text-sm font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2">
                <Edit2 size={16} />
                Edit
              </button>
              <button className="flex-1 px-3 py-2 border border-destructive text-destructive rounded text-sm font-medium hover:bg-destructive/10 transition-colors flex items-center justify-center gap-2">
                <Trash2 size={16} />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
