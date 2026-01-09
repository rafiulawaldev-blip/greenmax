import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Battery Applications | Solar, Residential & Industrial ESS',
  description: 'GreenMax batteries power solar storage, residential backup, and industrial energy systems.',
}

export default function ApplicationsPage() {
  const applications = [
    {
      id: 'solar',
      title: 'Solar Energy Storage',
      description: 'Store excess solar power efficiently for nighttime use and outages.',
      icon: (
        <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: 'residential',
      title: 'Residential ESS',
      description: 'Silent, compact, and maintenance-free home backup batteries.',
      icon: (
        <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      id: 'telecom',
      title: 'Telecom & Backup Power',
      description: 'Stable power for critical systems with extended cycle life.',
      icon: (
        <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
      ),
    },
    {
      id: 'commercial',
      title: 'Commercial & Industrial ESS',
      description: 'Scalable lithium storage for factories, offices, and microgrids.',
      icon: (
        <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Applications</h1>
          <p className="text-xl text-center text-primary-100 max-w-3xl mx-auto">
            GreenMax batteries power a wide range of energy storage applications across residential, commercial, and industrial sectors.
          </p>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applications.map((app) => (
              <div
                key={app.id}
                id={app.id}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                  {app.icon}
                </div>
                <h2 className="text-2xl font-bold mb-4">{app.title}</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Power Your Application?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Contact us to discuss your specific energy storage needs.
          </p>
          <a href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Get in Touch
          </a>
        </div>
      </section>
    </>
  )
}

