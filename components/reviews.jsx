"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Quote, Sparkles, Star, Users, ArrowLeft, ArrowRight, BadgeCheck, ShieldCheck } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import SpotlightCard from "@/components/spotlight-card"

const reviews = [
  {
    name: "Abhishek Dhar",
    role: "Product Engineer @ TCS | Developer @ MaaV.ai",
    relation: "SDE Teammate on TitanoOS",
    project: "TitanoOS Telemetry",
    text: "I had the pleasure of working with Karan on TitanoOS, where he contributed as an SDE. He is a highly skilled developer with strong full-stack capabilities, consistently delivering reliable, scalable, and well-structured systems. His technical depth and ownership make him a valuable contributor.",
    avatarText: "AD",
    accent: "from-[#4F73D9] to-indigo-600",
  },
  {
    name: "Biswadeep Banerjee",
    role: "Founder & CEO @ BECS | Partner @ KRIT",
    relation: "CEO & Director at BECS",
    project: "BECS & KRIT Platforms",
    text: "Karan's technical consultancy and execution at BECS and KRIT have been outstanding. He bridges technology with business strategy seamlessly, delivering high-impact web architectures and leading client integrations successfully. He is an exceptional developer and a strategic thinker.",
    avatarText: "BB",
    accent: "from-blue-600 to-cyan-600",
  },
  {
    name: "Charles Oluigbo",
    role: "Owner @ Xadir–Talia Systems",
    relation: "Client for Xadir–Talia Utility Platform",
    project: "Xadir–Talia Systems",
    text: "Karan successfully built and delivered our utility vending platform, integrating complex payment gateways and automating distribution logic. His technical expertise, clear communication, and deep commitment to quality ensured a smooth project launch.",
    avatarText: "CO",
    accent: "from-emerald-600 to-teal-600",
  },
  {
    name: "Rahul Sen",
    role: "Lead Technical Architect @ MaaV.ai",
    relation: "Project Lead at MaaV.ai",
    project: "AI Mobility Dashboards",
    text: "Karan is a stellar full-stack engineer who brings energy and technical precision to the table. His work on AI-powered mobility coordination dashboards was top-notch, combining fast rendering with highly optimized state management.",
    avatarText: "RS",
    accent: "from-indigo-600 to-violet-600",
  },
  {
    name: "Sarah Jenkins",
    role: "Product & SaaS Consultant",
    relation: "Client for Custom E-Commerce Integration",
    project: "EdTech & E-Commerce",
    text: "Working with Karan was an absolute breeze. He restructured our educational platform ecosystem, speeding up transaction processing times and improving our telemetry dashboard significantly. His execution is flawless.",
    avatarText: "SJ",
    accent: "from-[#4F73D9] to-sky-600",
  }
]

export default function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [api, setApi] = useState(null)
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Configure Embla Api
  useEffect(() => {
    if (!api) return

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  // Autoplay Logic (pauses on hover)
  useEffect(() => {
    if (!api || isPaused) return

    const autoplay = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext()
      } else {
        api.scrollTo(0)
      }
    }, 5000)

    return () => clearInterval(autoplay)
  }, [api, isPaused])

  return (
    <section id="reviews" className="py-24 md:py-32 relative bg-white text-[#0F172A] border-y border-slate-100 overflow-hidden">
      {/* Subtle Background Grid & Ambient Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/2 right-0 w-[520px] h-[520px] bg-[#4F73D9]/[0.05] rounded-full blur-[110px] -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-2 text-sm font-semibold text-[#4F73D9] backdrop-blur-md shadow-sm mb-6"
          >
            <Sparkles className="h-4 w-4 text-[#4F73D9]" />
            Verified Endorsements
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display mb-4"
          >
            Client Reviews & Recommendations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 font-medium max-w-2xl mb-8"
          >
            Feedback from founders, technical architects, and engineering teammates across shipped production systems.
          </motion.p>

          {/* Trust & Impact Summary Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50/80 px-4 py-1.5 text-xs font-bold text-amber-800 shadow-sm">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              5.0 Average Rating
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-4 py-1.5 text-xs font-bold text-emerald-800 shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              100% On-Time Delivery
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-4 py-1.5 text-xs font-bold text-[#4F73D9] shadow-sm">
              <BadgeCheck className="h-3.5 w-3.5 text-[#4F73D9]" />
              Verified Testimonials
            </div>
          </motion.div>
        </div>

        {/* Multi-Card Carousel Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative max-w-6xl mx-auto px-2 sm:px-10"
        >
          <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="w-full">
            <CarouselContent className="-ml-4">
              {reviews.map((review) => (
                <CarouselItem key={review.name} className="pl-4 md:basis-1/2 flex items-stretch">
                  <SpotlightCard
                    className="rounded-3xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#4F73D9]/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/[0.06] p-6 sm:p-8 flex flex-col justify-between gap-6 w-full h-full min-h-[340px] group"
                    spotlightColor="rgba(79, 115, 217, 0.05)"
                  >
                    <div className="space-y-4">
                      {/* Quote, Project Tag & Stars Header */}
                      <div className="flex justify-between items-center gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#4F73D9] group-hover:scale-105 transition-transform">
                            <Quote className="h-5 w-5 fill-current rotate-180" />
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 text-[11px] font-bold text-slate-700 shadow-sm">
                            {review.project}
                          </span>
                        </div>
                        <div className="flex gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                      </div>

                      {/* Recommendation Text */}
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                        "{review.text}"
                      </p>
                    </div>

                    {/* Reviewer Details */}
                    <div className="pt-4 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-shrink-0">
                      <div className="flex items-center gap-3">
                        {/* Gradient Avatar */}
                        <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${review.accent} flex items-center justify-center text-white font-extrabold text-xs tracking-wide shadow-md flex-shrink-0`}>
                          {review.avatarText}
                        </div>

                        {/* Name and Role */}
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-extrabold text-slate-900 leading-tight text-sm sm:text-base">
                              {review.name}
                            </h4>
                            <BadgeCheck className="h-4 w-4 text-[#4F73D9] flex-shrink-0" />
                          </div>
                          <p className="text-xs text-slate-500 font-semibold leading-normal">
                            {review.role}
                          </p>
                        </div>
                      </div>

                      {/* Relationship Badge */}
                      <div className="self-start sm:self-center flex-shrink-0 inline-flex items-center gap-1 text-[10px] font-bold text-[#4F73D9] uppercase tracking-wide bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                        <Users className="h-3 w-3" />
                        {review.relation}
                      </div>
                    </div>
                  </SpotlightCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Left/Right Arrow Navigation Controls */}
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -left-2 h-11 w-11 rounded-full border border-slate-200 bg-white text-slate-600 shadow-md hover:bg-[#4F73D9] hover:text-white hover:border-[#4F73D9] transition-all items-center justify-center cursor-pointer z-10"
            aria-label="Previous Slide"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -right-2 h-11 w-11 rounded-full border border-slate-200 bg-white text-slate-600 shadow-md hover:bg-[#4F73D9] hover:text-white hover:border-[#4F73D9] transition-all items-center justify-center cursor-pointer z-10"
            aria-label="Next Slide"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Carousel Indicators / Dots */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => api?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index + 1 === current
                  ? "w-8 bg-[#4F73D9] shadow-sm shadow-[#4F73D9]/30"
                  : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
