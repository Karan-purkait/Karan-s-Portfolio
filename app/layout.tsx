import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://karan-purkait.vercel.app"
const aiSeoUrl = process.env.NEXT_PUBLIC_AI_SEO_URL || "http://localhost:4000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Karan Purkait | Software Developer & Data Analyst",
    template: "%s | Karan Purkait",
  },
  description:
    "Portfolio of Karan Purkait — Software Developer and Data Analyst specializing in full-stack web platforms, data analytics, and intelligent systems.",
  keywords: [
    "Karan Purkait",
    "Karan Purkait Portfolio",
    "Software Developer",
    "Data Analyst",
    "Full-Stack Developer",
    "Software Engineer",
    "Python",
    "SQL",
    "Power BI",
    "Tableau",
    "Next.js Developer",
    "React Developer",
    "Data Analytics",
    "Machine Learning",
    "Web Developer Portfolio",
  ],
  authors: [
    {
      name: "Karan Purkait",
      url: "https://github.com/Karan-purkait",
    },
  ],
  creator: "Karan Purkait",
  publisher: "Karan Purkait",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Karan Purkait Portfolio",
    title: "Karan Purkait | Software Developer & Data Analyst",
    description:
      "Software Developer and Data Analyst specializing in scalable web systems, data pipelines, and intelligent analytics.",
    images: [
      {
        url: "/mypic.jpeg",
        width: 800,
        height: 800,
        alt: "Karan Purkait - Software Developer & Data Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Purkait | Software Developer & Data Analyst",
    description:
      "Software Developer and Data Analyst specializing in scalable web systems, data pipelines, and intelligent analytics.",
    images: ["/mypic.jpeg"],
    creator: "@KaranPurkait",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Karan Purkait",
  url: siteUrl,
  image: `${siteUrl}/mypic.jpeg`,
  jobTitle: ["Software Developer", "Data Analyst"],
  description:
    "Software Developer and Data Analyst specializing in full-stack web platforms, data pipelines, and intelligent systems.",
  email: "karanpurkait06@gmail.com",
  telephone: "+91 8972209802",
  sameAs: [
    "https://github.com/Karan-purkait",
    "https://www.linkedin.com/in/karan-purkait",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University Institute of Technology, The University of Burdwan",
  },
  knowsAbout: [
    "Python",
    "SQL",
    "Data Analytics",
    "Power BI",
    "Tableau",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Data Engineering",
    "Machine Learning",
    "Prompt Engineering",
  ],
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Karan Purkait Portfolio",
  description:
    "Portfolio of Karan Purkait — Software Developer and Data Analyst.",
  publisher: {
    "@id": `${siteUrl}/#person`,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} font-sans bg-white text-[#0F172A] antialiased`}>
        {/* Pehchaan AI SEO SDK Tracker */}
        <Script
          src={`${aiSeoUrl}/api/v1/sdk/script.js`}
          data-site-id="6a9e60a72572ca9aac692889"
          data-auto-apply="true"
          strategy="afterInteractive"
        />

        {children}
      </body>
    </html>
  )
}

