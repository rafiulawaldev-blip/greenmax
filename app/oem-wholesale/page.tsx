import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'OEM & Wholesale Services | Custom Battery Solutions – GreenMax',
  description: 'GreenMax offers OEM/ODM services and bulk order solutions for custom battery requirements.',
}

export default function OEMWholesalePage() {
  const services = [
    'Voltage & capacity customization',
    'Logo & casing branding',
    'Bluetooth / smart BMS options',
    'Bulk pricing & export support',
  ]

  const processSteps = [
    {
      step: '1',
      title: 'Requirement Confirmation',
      description: 'We work with you to understand your specific battery requirements and technical specifications.',
    },
    {
      step: '2',
      title: 'Specification Approval',
      description: 'Our engineering team reviews and approves the specifications, ensuring feasibility and compliance.',
    },
    {
      step: '3',
      title: 'Sample (Optional)',
      description: 'We can provide samples for testing and approval before mass production begins.',
    },
    {
      step: '4',
      title: 'Mass Production',
      description: 'Production begins with strict quality control at every stage of manufacturing.',
    },
    {
      step: '5',
      title: 'Quality Inspection',
      description: 'Comprehensive testing and inspection ensure every product meets our high standards.',
    },
    {
      step: '6',
      title: 'Shipment',
      description: 'Products are carefully packaged and shipped according to your requirements.',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">OEM & Wholesale</h1>
          <p className="text-xl text-center text-primary-100 max-w-3xl mx-auto">
            Custom battery solutions for businesses looking for OEM/ODM services and bulk ordering.
          </p>
        </div>
      </section>

      {/* OEM/ODM Services */}
      <section id="services" className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">OEM / ODM Services</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 text-center">
              GreenMax offers comprehensive OEM and ODM services to meet your specific battery requirements. 
              Whether you need custom voltage, capacity, branding, or features, we can deliver.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-600">
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700 text-lg">{service}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Order Process */}
      <section id="process" className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Bulk Order Process</h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {processSteps.map((item) => (
                <div key={item.step} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Custom Order?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Contact us to discuss your OEM/ODM requirements or request a bulk order quote.
          </p>
          <a href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Request a Quote
          </a>
        </div>
      </section>
    </>
  )
}

