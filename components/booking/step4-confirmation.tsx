"use client";

import Image from "next/image";
import { CheckCircle2, AlertCircle } from "lucide-react";

const barbers = {
  1: { name: "Marcus Johnson", image: "/professional-barber-marcus.jpg" },
  2: { name: "David Chen", image: "/professional-barber-david.jpg" },
  3: { name: "James Rodriguez", image: "/professional-barber-james.jpg" },
  4: { name: "Alex Thompson", image: "/professional-barber-alex.jpg" },
  5: { name: "Carlos Mendez", image: "/professional-barber-james.jpg" },
  6: { name: "Ryan Smith", image: "/professional-barber-david.jpg" },
};

interface BookingStep4ConfirmationProps {
  bookingData: any;
  onBack: () => void;
  onConfirm: () => void;
}

export default function BookingStep4Confirmation({
  bookingData,
  onBack,
  onConfirm,
}: BookingStep4ConfirmationProps) {
  const barberInfo = barbers[bookingData.barber as keyof typeof barbers];
  
  if (!bookingData.service) {
    return (
        <div className="text-center p-8">
            <p className="text-red-500 font-bold mb-4">Missing booking information.</p>
             <button
              onClick={onBack}
              className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
            >
              Go Back to Start
            </button>
        </div>
    )
  }

  const dateObj = new Date(bookingData.date);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Confirm Your Booking</h2>
        <p className="opacity-70">Review your appointment details</p>
      </div>

      {/* Booking Summary */}
      <div className="bg-card border border-border rounded-lg p-8 mb-8">
        <div className="space-y-6">
          {/* Service */}
          <div className="pb-6 border-b border-border">
            <h3 className="font-semibold text-sm uppercase opacity-70 mb-2">
              Service
            </h3>
            <p className="text-xl font-bold mb-1">{bookingData.service.name}</p>
            <p className="text-sm opacity-70">
              {bookingData.service.description}
            </p>
            <div className="mt-3 flex gap-4 text-sm">
              <span>{bookingData.service.duration}</span>
              <span className="font-semibold">{bookingData.service.price}</span>
            </div>
          </div>

          {/* Barber */}
          <div className="pb-6 border-b border-border">
            <h3 className="font-semibold text-sm uppercase opacity-70 mb-3">
              Barber
            </h3>
            <div className="flex gap-4 items-center">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={barberInfo.image || "/placeholder.svg"}
                  alt={barberInfo.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-bold">{barberInfo.name}</p>
              </div>
            </div>
          </div>

          {/* Date & Time */}
          <div>
            <h3 className="font-semibold text-sm uppercase opacity-70 mb-2">
              Date & Time
            </h3>
            <p className="text-xl font-bold mb-1">{formattedDate}</p>
            <p className="text-lg">{bookingData.time}</p>
          </div>
        </div>
      </div>

      {/* Notice */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-8 flex gap-3">
        <AlertCircle
          size={20}
          className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5"
        />
        <div className="text-sm">
          <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
            Confirmation Required
          </p>
          <p className="text-blue-800 dark:text-blue-200">
            A confirmation email will be sent to your registered email address.
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          className="flex-grow py-3 bg-primary text-background rounded-lg font-semibold hover:cursor-pointer transition-colors flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={20} />
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
