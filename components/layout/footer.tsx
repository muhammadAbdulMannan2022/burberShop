import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-primary text-background mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">The Barber</h3>
            <p className="text-sm opacity-80">Premium barber shop booking platform for the modern professional.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/services" className="hover:opacity-100">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-100">
                  Haircuts
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-100">
                  Styling
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/" className="hover:opacity-100">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:opacity-100">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:opacity-100">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/" className="hover:opacity-100">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:opacity-100">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-opacity-20 border-background pt-8">
          <p className="text-sm opacity-80 text-center">© 2025 The Barber. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
