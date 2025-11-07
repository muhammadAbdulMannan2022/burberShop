import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-20 md:py-32 bg-radial from-gray-800 to-black text-background">
      <div className="container flex flex-col items-center text-center gap-6">
        <h1 className="text-4xl md:text-6xl font-bold text-balance">
          Premium Cuts, Expert Hands
        </h1>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl text-balance">
          Book your perfect haircut with our talented barbers. Fast, reliable,
          and always on point.
        </p>
        <Link
          href="/booking"
          className="px-8 py-4 bg-secondary text-black rounded-lg font-semibold  inline-block mt-4"
        >
          Book Your Appointment
        </Link>
      </div>
    </section>
  );
}
