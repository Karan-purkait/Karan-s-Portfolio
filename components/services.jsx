"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { Sparkles, Code2, BarChart3, Cloud, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import SpotlightCard from "@/components/spotlight-card"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"

const services = [
  {
    icon: <Code2 className="h-6 w-6 text-[#4F73D9]" />,
    title: "Full-Stack Web & E-Commerce",
    desc: "End-to-end corporate websites, SaaS portals, and e-commerce platforms engineered for speed, SEO, and seamless payment integrations.",
    highlights: [
      "Next.js, React.js & Tailwind CSS",
      "Node.js, Express.js & REST APIs",
      "Payment Gateways & Admin Portals",
    ],
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-[#4F73D9]" />,
    title: "Data Analytics & Power BI",
    desc: "Interactive executive dashboards, SQL query optimization, and automated ETL pipelines that turn raw operational data into clear KPIs.",
    highlights: [
      "Power BI, DAX & Power Query",
      "SQL (PostgreSQL, MySQL) & Python",
      "KPI Modeling & Trend Analysis",
    ],
  },
  {
    icon: <Cloud className="h-6 w-6 text-[#4F73D9]" />,
    title: "Cloud, DevOps & AI Workflows",
    desc: "Reliable cloud deployments, Linux server administration, and AI-powered automation workflows tailored for growing teams.",
    highlights: [
      "AWS (EC2, S3), Docker & Nginx",
      "Linux, PuTTY, SSH & CI/CD",
      "RAG Pipelines & Prompt Engineering",
    ],
  },
]

const processSteps = [
  { step: "01", title: "Discover & Architect", desc: "Align on goals, data models, and system architecture." },
  { step: "02", title: "Build & Optimize", desc: "Ship clean, tested code with fast queries and responsive UI." },
  { step: "03", title: "Deploy & Measure", desc: "Launch on cloud infrastructure with monitoring and KPI tracking." },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [mobileApi, setMobileApi] = useState(null)
  const [mobileCurrent, setMobileCurrent] = useState(0)
  const [mobileCount, setMobileCount] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!mobileApi) return
    setMobileCount(mobileApi.scrollSnapList().length)
    setMobileCurrent(mobileApi.selectedScrollSnap() + 1)
    mobileApi.on("select", () => {
      setMobileCurrent(mobileApi.selectedScrollSnap() + 1)
    })
  }, [mobileApi])

  useEffect(() => {
    if (!mobileApi || isPaused) return
    const timer = setInterval(() => {
      if (mobileApi.canScrollNext()) {
        mobileApi.scrollNext()
      } else {
        mobileApi.scrollTo(0)
      }
    }, 4000)
    return () => clearInterval(timer)
  }, [mobileApi, isPaused])

  return (
    <section
      id="services"
      className="py-16 md:py-32 relative bg-white text-[#0F172A] border-y border-slate-100 overflow-hidden"
    >
      {/* Subtle Background Grid & Ambient Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-[#4F73D9]/[0.04] rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-2 text-sm font-semibold text-[#4F73D9] backdrop-blur-md shadow-sm mb-6">
              <Sparkles className="h-4 w-4 text-[#4F73D9]" />
              Services & Collaboration
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display mb-4">
              How I Can Help You Scale
            </h2>
            <p className="text-lg text-slate-500 font-medium">
              Available for full-time roles, technical consulting, and end-to-end product or analytics delivery.
            </p>
          </motion.div>

          <Button
            className="w-fit rounded-full bg-[#4F73D9] hover:bg-[#3D5DB3] text-white font-bold px-7 py-6 text-sm shadow-md hover:shadow-lg transition-all"
            asChild
          >
            <a href="#contact">
              Discuss a Project <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Mobile Auto-Carousel (< md) */}
        <div
          className="md:hidden mb-10"
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <Carousel setApi={setMobileApi} opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {services.map((service) => (
                <CarouselItem key={service.title} className="basis-full p-1">
                  <SpotlightCard
                    className="h-full rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 flex flex-col justify-between gap-5 shadow-sm"
                    spotlightColor="rgba(79, 115, 217, 0.05)"
                  >
                    <div className="space-y-3">
                      <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                        {service.icon}
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900">{service.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
                    </div>
                    <ul className="space-y-2 pt-3 border-t border-slate-200/70">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-[#4F73D9] flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              type="button"
              onClick={() => mobileApi?.scrollPrev()}
              aria-label="Previous service"
              className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: mobileCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => mobileApi?.scrollTo(idx)}
                  aria-label={`Go to service ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx + 1 === mobileCurrent ? "w-6 bg-[#4F73D9]" : "w-2 bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => mobileApi?.scrollNext()}
              aria-label="Next service"
              className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3 Service Cards (>= md) */}
        <div className="hidden md:grid gap-8 md:grid-cols-3 mb-14">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="h-full"
            >
              <SpotlightCard
                className="h-full rounded-3xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#4F73D9]/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/[0.06] hover:-translate-y-1 p-7 flex flex-col justify-between gap-6 group"
                spotlightColor="rgba(79, 115, 217, 0.05)"
              >
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#4F73D9] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-200/70">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#4F73D9] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* 3-Step Process Strip */}
        <div className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-6 sm:p-8 grid gap-6 md:grid-cols-3">
          {processSteps.map((item) => (
            <div key={item.step} className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-[#4F73D9] text-[#D4F700] font-black text-sm flex items-center justify-center flex-shrink-0 shadow-sm">
                {item.step}
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
