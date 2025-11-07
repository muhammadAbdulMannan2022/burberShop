const testimonials = [
  {
    name: "John Smith",
    text: "Best booking experience ever. Quick, easy, and the barbers are amazing!",
    rating: 5,
  },
  {
    name: "Michael Brown",
    text: "Love the premium service. Worth every penny. Highly recommend!",
    rating: 5,
  },
  {
    name: "David Wilson",
    text: "Professional and efficient. Will definitely be booking again.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-primary text-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-black bg-opacity-30 p-6 rounded-lg">
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <span key={i} className="text-accent">
                      ★
                    </span>
                  ))}
              </div>
              <p className="mb-4 opacity-90">{testimonial.text}</p>
              <p className="font-semibold">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
