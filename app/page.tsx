import Navbar from "@/components/layout/navbar"
import Hero from "@/components/sections/hero"
import FeaturedServices from "@/components/sections/featured-services"
import FeaturedBarbers from "@/components/sections/featured-barbers"
import HowItWorks from "@/components/sections/how-it-works"
import Testimonials from "@/components/sections/testimonials"
import Footer from "@/components/layout/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedServices />
      <FeaturedBarbers />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </>
  )
}
