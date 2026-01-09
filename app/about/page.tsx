import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About GreenMax | Lithium Battery Manufacturing Experts',
  description: 'Learn about GreenMax, a trusted manufacturer of long-life LiFePO4 battery systems.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center">About GreenMax</h1>
        </div>
      </section>

      {/* Company Overview */}
      <section id="overview" className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Company Overview</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              GreenMax is a lithium battery brand focused exclusively on LiFePO4 energy storage solutions. We design and manufacture safe, long-life battery systems for solar, backup, and industrial energy applications worldwide.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our commitment to quality, safety, and performance has made us a trusted partner for businesses and consumers seeking reliable energy storage solutions. With state-of-the-art manufacturing facilities and rigorous quality control processes, GreenMax delivers batteries that exceed industry standards.
            </p>
          </div>
        </div>
      </section>

      {/* Manufacturing & Quality */}
      <section id="manufacturing" className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Manufacturing & Quality</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Our Manufacturing Process</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Automated assembly lines</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Cell matching & aging tests</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>BMS functional testing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Voltage, capacity, and safety verification</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Quality Assurance</h3>
              <p className="text-gray-700 mb-4">
                Every battery undergoes comprehensive testing to ensure it meets our high standards for performance, safety, and reliability.
              </p>
              <p className="text-gray-700">
                Our quality control team performs rigorous inspections at every stage of production, from raw materials to final packaging, ensuring consistent quality across all products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Certifications & Compliance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-primary-600 mb-3">UN38.3</div>
              <p className="text-gray-700">Transportation safety certification</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-primary-600 mb-3">MSDS</div>
              <p className="text-gray-700">Material Safety Data Sheet</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-primary-600 mb-3">CE / IEC</div>
              <p className="text-gray-700">European compliance standards (model dependent)</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

