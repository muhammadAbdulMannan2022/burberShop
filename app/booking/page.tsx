"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import BookingStep1Service from "@/components/booking/step1-service";
import BookingStep2Barber from "@/components/booking/step2-barber";
import BookingStep3DateTime from "@/components/booking/step3-datetime";
import BookingStep4Confirmation from "@/components/booking/step4-confirmation";
import { CheckCircle2 } from "lucide-react";

function BookingContent() {
  const searchParams = useSearchParams();
  const barberId = searchParams.get("barberId");

  const [step, setStep] = useState(barberId ? 2 : 1);
  const [bookingData, setBookingData] = useState({
    service: null as any,
    barber: barberId ? Number.parseInt(barberId) : null,
    date: null as string | null,
    time: null as string | null,
  });

  const handleStepUpdate = (data: any) => {
    setBookingData((prev) => ({ ...prev, ...data }));
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirm = () => {
    console.log("Booking confirmed:", bookingData);
    alert("Booking confirmed! Check your email for details.");
  };

  const steps = [
    { number: 1, title: "Service" },
    { number: 2, title: "Barber" },
    { number: 3, title: "Date & Time" },
    { number: 4, title: "Confirm" },
  ];

  // Calculate progress percentage (for line fill)
  const progress = ((step - 1) / (steps.length - 1)) * 100;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="container py-12 md:py-16">
          {/* Progress Indicator with Animated Line */}
          <div className="mb-16 flex flex-col items-center">
            {/* Stepper Container */}
            <div className="w-full max-w-4xl">
              {/* Step Circles + Line */}
              <div className="relative flex items-center justify-between">
                {/* Background Line */}
                <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-muted rounded-full -z-10" />

                {/* Progress Line */}
                <div
                  className="absolute left-0 top-1/2 h-1 -translate-y-1/2 bg-primary rounded-full transition-all duration-500 ease-in-out -z-10"
                  style={{ width: `${progress}%` }}
                />

                {/* Step Circles */}
                {steps.map((s, index) => (
                  <div
                    key={s.number}
                    className="flex flex-col items-center z-10"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                        step > s.number
                          ? "bg-primary text-background"
                          : step === s.number
                          ? "bg-primary text-background ring-4 ring-primary/20"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step > s.number ? <CheckCircle2 size={20} /> : s.number}
                    </div>
                  </div>
                ))}
              </div>

              {/* Step Labels */}
              <div className="mt-4 relative flex items-center justify-between">
                {steps.map((s) => (
                  <span
                    key={s.number}
                    className={`text-sm font-medium transition-colors w-fit  ${
                      step >= s.number
                        ? "text-foreground"
                        : "text-muted-foreground opacity-50"
                    }`}
                  >
                    {s.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Step Content */}
          <div className="max-w-2xl mx-auto">
            {step === 1 && <BookingStep1Service onNext={handleStepUpdate} />}
            {step === 2 && (
              <BookingStep2Barber
                onNext={handleStepUpdate}
                onBack={handleBack}
                selectedBarberId={bookingData.barber}
              />
            )}
            {step === 3 && (
              <BookingStep3DateTime
                onNext={handleStepUpdate}
                onBack={handleBack}
                selectedService={bookingData.service}
              />
            )}
            {step === 4 && (
              <BookingStep4Confirmation
                bookingData={bookingData}
                onBack={handleBack}
                onConfirm={handleConfirm}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
