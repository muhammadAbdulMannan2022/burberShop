import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BarberCardProps {
  id: number;
  name: string;
  specialty: string;
  image: string;
  rating?: number;
  reviews?: string | number;
}

export default function BarberCard({
  id,
  name,
  specialty,
  image,
  rating,
  reviews,
}: BarberCardProps) {
  return (
    <div className="text-center group border pb-5 rounded-2xl shadow">
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          width={300}
          height={300}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform"
        />
      </div>
      <h3 className="text-lg font-semibold mb-1">{name}</h3>
      <p className="text-sm opacity-70 mb-4">{specialty}</p>
      <div className="flex justify-between px-5">
        <div className="flex items-center gap-2 mt-4 text-sm">
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{rating}</span>
          </div>
          <span className="opacity-70">({reviews} reviews)</span>
        </div>
        <Link
          href={`/barber/${id}`}
          className="px-4 py-2 bg-primary text-background rounded-lg text-sm font-medium inline-block"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}
