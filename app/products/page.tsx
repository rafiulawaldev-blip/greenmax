import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LiFePO4 Batteries | 48V & 60V Lithium Battery Packs – GreenMax',
  description: 'Explore GreenMax lithium battery packs designed for solar and energy storage applications.',
}

export default function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Products</h1>
          <p className="text-xl text-center text-primary-100 max-w-3xl mx-auto">
            GreenMax lithium batteries are engineered for durability, safety, and long-term performance.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Product Categories</h2>

          {/* 48V Series */}
          <div id="48v-series" className="mb-16">
            <div className="bg-gradient-to-r from-primary-50 to-white p-8 rounded-lg mb-8">
              <h3 className="text-3xl font-bold mb-6">48V LiFePO4 Battery Series</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Card */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="text-2xl font-semibold mb-4">48V 200Ah LiFePO4 Battery</h4>
                  <p className="text-gray-600 mb-6">
                    High-performance 51.2V LiFePO4 battery designed for solar and backup energy storage systems.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Nominal Voltage:</span>
                      <span className="font-semibold">51.2V</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">200Ah</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Usable Energy:</span>
                      <span className="font-semibold">10.24kWh</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Charge Current:</span>
                      <span className="font-semibold">100A</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Discharge Current:</span>
                      <span className="font-semibold">100A</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cycle Life:</span>
                      <span className="font-semibold">&gt;2000 cycles</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-semibold">80kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Applications:</span>
                      <span className="font-semibold">Solar ESS, Backup Power, Residential Storage</span>
                    </div>
                  </div>
                  <Link href="/contact" className="btn-primary w-full text-center block">
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 60V Series */}
          <div id="60v-series" className="mb-16">
            <div className="bg-gradient-to-r from-primary-50 to-white p-8 rounded-lg mb-8">
              <h3 className="text-3xl font-bold mb-6">60V LiFePO4 Battery Series</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Card */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="text-2xl font-semibold mb-4">60V 200Ah LiFePO4 Battery</h4>
                  <p className="text-gray-600 mb-6">
                    Advanced 60V lithium battery with Bluetooth BMS for commercial and industrial use.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Nominal Voltage:</span>
                      <span className="font-semibold">60V</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">200Ah</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Usable Energy:</span>
                      <span className="font-semibold">12kWh</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">BMS:</span>
                      <span className="font-semibold">60A with Bluetooth</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cycle Life:</span>
                      <span className="font-semibold">&gt;6000 cycles</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-semibold">90kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Applications:</span>
                      <span className="font-semibold">Commercial & Industrial ESS</span>
                    </div>
                  </div>
                  <Link href="/contact" className="btn-primary w-full text-center block">
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Product Comparison */}
          <div id="comparison" className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-3xl font-bold mb-8 text-center">Product Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg">
                <thead className="bg-primary-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Specification</th>
                    <th className="px-6 py-4 text-center">48V Series</th>
                    <th className="px-6 py-4 text-center">60V Series</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 font-medium">Nominal Voltage</td>
                    <td className="px-6 py-4 text-center">51.2V</td>
                    <td className="px-6 py-4 text-center">60V</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Capacity</td>
                    <td className="px-6 py-4 text-center">200Ah</td>
                    <td className="px-6 py-4 text-center">200Ah</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Usable Energy</td>
                    <td className="px-6 py-4 text-center">10.24kWh</td>
                    <td className="px-6 py-4 text-center">12kWh</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Cycle Life</td>
                    <td className="px-6 py-4 text-center">&gt;2000 cycles</td>
                    <td className="px-6 py-4 text-center">&gt;6000 cycles</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">BMS Features</td>
                    <td className="px-6 py-4 text-center">Standard</td>
                    <td className="px-6 py-4 text-center">Bluetooth Enabled</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

