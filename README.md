# GreenMax Website

A modern, professional website for GreenMax - a LiFePO4 battery manufacturer specializing in energy storage solutions.

## Features

- **Modern Design**: Built with Next.js 14, React, TypeScript, and Tailwind CSS
- **Responsive Layout**: Mobile-first design that works on all devices
- **SEO Optimized**: Meta tags and structured content for better search engine visibility
- **Fast Performance**: Optimized for speed with Next.js App Router
- **Accessible**: Semantic HTML and proper ARIA labels

## Pages

- **Home**: Hero section, Why GreenMax, Product Highlights, Applications, Trust Section
- **About**: Company Overview, Manufacturing & Quality, Certifications
- **Products**: 48V and 60V LiFePO4 Battery Series with specifications
- **Applications**: Solar, Residential, Telecom, Commercial & Industrial ESS
- **OEM & Wholesale**: Custom services and bulk order process
- **Support**: Technical Specifications, FAQs, Warranty & After-Sales
- **Contact**: Quotation form and business terms

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── about/          # About page
│   ├── applications/   # Applications page
│   ├── contact/        # Contact page
│   ├── oem-wholesale/  # OEM & Wholesale page
│   ├── products/       # Products page
│   ├── support/        # Support page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/
│   ├── Header.tsx      # Navigation header
│   └── Footer.tsx      # Footer component
└── public/             # Static assets
```

## Customization

- **Colors**: Edit `tailwind.config.js` to customize the primary color scheme
- **Content**: All page content can be edited in the respective page files in the `app/` directory
- **Styling**: Global styles are in `app/globals.css`, component styles use Tailwind utility classes

## Contact Form

The contact form currently simulates submission. To connect it to a backend:

1. Create an API route in `app/api/contact/route.ts`
2. Update the `handleSubmit` function in `app/contact/page.tsx` to call your API

## Deployment

This website can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any Node.js hosting service**

Simply connect your repository and the platform will automatically build and deploy your site.

## License

Copyright © GreenMax. All rights reserved.

