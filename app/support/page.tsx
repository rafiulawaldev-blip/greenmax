import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Support & Resources | Technical Specs, FAQs & Warranty – GreenMax',
  description: 'Find technical specifications, FAQs, warranty information, and after-sales support for GreenMax batteries.',
}

export default function SupportPage() {
  const faqs = [
    {
      question: 'What is the warranty period for GreenMax batteries?',
      answer: 'GreenMax batteries come with a comprehensive warranty period. Please contact us for specific warranty terms based on your product model.',
    },
    {
      question: 'How do I maintain my LiFePO4 battery?',
      answer: 'LiFePO4 batteries are low-maintenance. Keep them at room temperature, avoid deep discharges, and follow the manufacturer\'s charging guidelines.',
    },
    {
      question: 'Can I use GreenMax batteries in series or parallel?',
      answer: 'Yes, our batteries are designed to be connected in series or parallel, but please consult our technical documentation or contact support for proper configuration.',
    },
    {
      question: 'What is the expected cycle life?',
      answer: 'Our 48V series offers 2000+ cycles, while our 60V series offers 6000+ cycles, depending on usage conditions and depth of discharge.',
    },
    {
      question: 'Do you provide installation support?',
      answer: 'We provide comprehensive technical documentation. For complex installations, we recommend consulting with a certified installer or contacting our technical support team.',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Support</h1>
          <p className="text-xl text-center text-primary-100 max-w-3xl mx-auto">
            Find technical specifications, FAQs, warranty information, and after-sales support.
          </p>
        </div>
      </section>

      {/* Technical Specifications */}
      <section id="specifications" className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Technical Specifications</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <p className="text-gray-700 mb-6">
              Detailed technical specifications for all GreenMax battery models are available. 
              For specific technical data sheets, please contact our technical support team.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">48V Series Key Specs</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Nominal Voltage: 51.2V</li>
                  <li>• Capacity Options: 100Ah - 300Ah</li>
                  <li>• Cycle Life: &gt;2000 cycles</li>
                  <li>• Operating Temperature: -20°C to 60°C</li>
                  <li>• Protection: Smart BMS with multiple safety features</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">60V Series Key Specs</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Nominal Voltage: 60V</li>
                  <li>• Capacity Options: 100Ah - 300Ah</li>
                  <li>• Cycle Life: &gt;6000 cycles</li>
                  <li>• Operating Temperature: -20°C to 60°C</li>
                  <li>• Features: Bluetooth BMS for monitoring</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-3 text-primary-600">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warranty & After-Sales */}
      <section id="warranty" className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Warranty & After-Sales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4">Warranty Coverage</h3>
              <p className="text-gray-700 mb-4">
                GreenMax stands behind the quality of our products with comprehensive warranty coverage. 
                Our warranty protects against manufacturing defects and ensures you receive a reliable energy storage solution.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Manufacturing defect protection</li>
                <li>• Performance guarantee</li>
                <li>• Technical support included</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4">After-Sales Support</h3>
              <p className="text-gray-700 mb-4">
                Our dedicated support team is here to help you with any questions or issues after your purchase.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Technical assistance</li>
                <li>• Replacement parts availability</li>
                <li>• Remote troubleshooting support</li>
                <li>• Installation guidance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need More Help?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Our support team is ready to assist you with any questions or technical issues.
          </p>
          <a href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Contact Support
          </a>
        </div>
      </section>
    </>
  )
}

