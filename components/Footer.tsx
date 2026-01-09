import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">GreenMax</h3>
            <p className="mb-4">
              Leading manufacturer of high-performance LiFePO4 batteries for energy storage solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/applications" className="hover:text-white transition-colors">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products#48v-series" className="hover:text-white transition-colors">
                  48V Battery Series
                </Link>
              </li>
              <li>
                <Link href="/products#60v-series" className="hover:text-white transition-colors">
                  60V Battery Series
                </Link>
              </li>
              <li>
                <Link href="/support#specifications" className="hover:text-white transition-colors">
                  Technical Specs
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/support#faqs" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/support#warranty" className="hover:text-white transition-colors">
                  Warranty
                </Link>
              </li>
              <li>
                <Link href="/oem-wholesale" className="hover:text-white transition-colors">
                  OEM Services
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} GreenMax. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

