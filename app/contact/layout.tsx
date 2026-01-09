import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact GreenMax | Request Battery Quotation',
  description: 'Contact GreenMax for lithium battery pricing, OEM services, and bulk orders.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

