"use client";

import { useState } from "react";
import { Clock, DollarSign, Check } from "lucide-react";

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
];

interface BookingStep1ServiceProps {
  onNext: (data: any) => void;
}

export default function BookingStep1Service({
  onNext,
}: BookingStep1ServiceProps) {
  const [selectedService, setSelectedService] = useState<any>(null);

  const handleContinue = () => {
    if (selectedService) {
      onNext({ service: selectedService });
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Select a Service</h2>
        <p className="opacity-70">Choose the service you'd like to book</p>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-8">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => setSelectedService(service)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedService?.id === service.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-grow">
                <h3 className="font-semibold mb-1">{service.name}</h3>
                <p className="text-sm opacity-70 mb-2">{service.description}</p>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="opacity-70" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign size={16} className="opacity-70" />
                    <span>{service.price}</span>
                  </div>
                </div>
              </div>
              {selectedService?.id === service.id && (
                <Check size={24} className="text-primary flex-shrink-0 mt-1" />
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleContinue}
          disabled={!selectedService}
          className="flex-grow py-3 bg-primary text-background rounded-lg font-semibold hover:cursor-pointer disabled:opacity-50 transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
