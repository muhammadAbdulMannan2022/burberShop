import Link from "next/link";

interface ServiceCardProps {
  id: number;
  name: string;
  duration: string;
  price: string;
  description: string;
}

export default function ServiceCard({
  id,
  name,
  duration,
  price,
  description,
}: ServiceCardProps) {
  return (
    <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg hover:border-secondary transition-all flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold mb-2">{name}</h3>
        <p className="text-sm opacity-70 mb-4">{description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm opacity-70 font-medium">{duration}</span>
          <span className="text-xl font-bold text-primary">{price}</span>
        </div>
      </div>
      <Link
        href="/booking"
        className="w-full block px-4 py-2 bg-primary text-background rounded-lg text-sm font-medium hover:opacity-100 text-center"
      >
        Book Appointment
      </Link>
    </div>
  );
}
