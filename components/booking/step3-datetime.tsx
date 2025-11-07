"use client";

import { useState } from "react";
import { format, addDays, startOfDay } from "date-fns";
import { Calendar, Clock } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

interface BookingStep3DateTimeProps {
  onNext: (data: { date: string; time: string }) => void;
  onBack: () => void;
  selectedService?: any;
}

// Generate time slots: 9:00 AM to 5:00 PM, every 30 mins
const generateTimeSlots = () => {
  const slots: string[] = [];
  const startHour = 9;
  const endHour = 17; // 5 PM
  for (let hour = startHour; hour < endHour; hour++) {
    slots.push(`${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`);
    slots.push(`${hour % 12 || 12}:30 ${hour < 12 ? "AM" : "PM"}`);
  }
  return slots;
};

const timeSlots = generateTimeSlots();

export default function BookingStep3DateTime({
  onNext,
  onBack,
  selectedService,
}: BookingStep3DateTimeProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("");

  const today = startOfDay(new Date());

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      const dateStr = format(selectedDate, "yyyy-MM-dd");
      onNext({ date: dateStr, time: selectedTime });
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Select Date & Time</h2>
        <p className="opacity-70">Choose when you'd like to come in</p>
      </div>

      {/* Calendar */}
      <div className="mb-10">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar size={20} />
          Pick a Date
        </h3>
        <div className="bg-card border rounded-lg p-4 shadow-sm w-fit">
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            disabled={{ before: today }}
            fromDate={today}
            toDate={addDays(today, 60)} // Optional: limit to 60 days
            className="mx-auto"
            classNames={{
              day_selected: "bg-black text-background hover:bg-primary",
              day_today: "font-bold text-black",
              caption: "flex justify-center items-center h-10",
              nav_button: "hover:bg-muted rounded-md p-1",
              head_cell: "text-muted-foreground font-medium text-sm",
            }}
            style={{ width: "fit-content" }}
          />
        </div>
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-2">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Clock size={20} />
            Pick a Time
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`p-3 rounded-lg border-2 transition-all text-center font-medium text-sm ${
                  selectedTime === time
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-4 mt-10">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!selectedDate || !selectedTime}
          className="flex-grow hover:cursor-pointer py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
