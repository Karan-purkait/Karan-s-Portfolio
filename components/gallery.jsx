"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { Camera, Sparkles, Maximize2, X, Award, Mic2, Layers, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"

const galleryItems = [
  {
    src: "/gallery/community-lead-team.jpg",
    title: "Community Lead Team",
    subtitle: "Leading technical community initiatives, orientations, and developer events",
    category: "mentorship",
    tag: "Community Lead",
    objectPos: "object-center",
  },
  {
    src: "/gallery/apertre-admin.jpg",
    title: "Top Project Admin · Apertre 2.0",
    subtitle: "Resourcio Community Open Source Program",
    category: "mentorship",
    tag: "Open Source Leadership",
    objectPos: "object-center",
  },
  {
    src: "/gallery/bandwan-speaker.jpg",
    title: "Technical Seminar Keynote",
    subtitle: "Bandwan Govt. Polytechnic · Purulia, West Bengal",
    category: "speaking",
    tag: "Guest Speaker",
    objectPos: "object-top",
  },
  {
    src: "/gallery/bandwan-group.jpg",
    title: "Seminar Cohort & Student Group",
    subtitle: "Interactive career & software engineering session with students",
    category: "speaking",
    tag: "Community Impact",
    objectPos: "object-top",
  },
  {
    src: "/gallery/apertre-swag.jpg",
    title: "Mentor Appreciation & Swag Kit",
    subtitle: "\"Mentor of magic — you powered every PR!!\" · Team Apertre 2.0",
    category: "mentorship",
    tag: "Mentorship",
    objectPos: "object-center",
  },
  {
    src: "/gallery/bandwan-faculty.jpg",
    title: "With Faculty & Organizing Team",
    subtitle: "Bandwan Govt. Polytechnic · Post-seminar discussion",
    category: "speaking",
    tag: "Collaboration",
    objectPos: "object-top",
  },
]

const FILTERS = [
  { id: "all", label: "All Highlights", icon: Layers },
  { id: "speaking", label: "Seminars & Speaking", icon: Mic2 },
  { id: "mentorship", label: "Open Source & Mentorship", icon: Award },
]

export default function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeFilter, setActiveFilter] = useState("all")
  const [selectedImage, setSelectedImage] = useState(null)
  const [mobileApi, setMobileApi] = useState(null)
  const [mobileCurrent, setMobileCurrent] = useState(0)
  const [mobileCount, setMobileCount] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

  useEffect(() => {
    if (!mobileApi) return
    setMobileCount(mobileApi.scrollSnapList().length)
    setMobileCurrent(mobileApi.selectedScrollSnap() + 1)
    mobileApi.on("select", () => {
      setMobileCurrent(mobileApi.selectedScrollSnap() + 1)
    })
  }, [mobileApi, filteredItems.length])

  useEffect(() => {
    if (!mobileApi || isPaused) return
    const timer = setInterval(() => {
      if (mobileApi.canScrollNext()) {
        mobileApi.scrollNext()
      } else {
        mobileApi.scrollTo(0)
      }
    }, 3500)
    return () => clearInterval(timer)
  }, [mobileApi, isPaused])

  return (
    <section
      id="gallery"
      className="py-16 md:py-32 relative bg-[#4F73D9] text-white border-y border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[450px] h-[450px] bg-white/[0.04] rounded-full blur-[110px]" />
        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-[#D4F700]/[0.06] rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-[#D4F700] backdrop-blur-md shadow-sm mb-6">
              <Camera className="h-4 w-4 text-[#D4F700]" />
              Moments & Community
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display mb-4">
              Seminars, Mentorship & Highlights
            </h2>
            <p className="text-lg text-blue-100 font-medium">
              Snapshots from technical seminars, open-source project administration, and mentoring aspiring engineers.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/10 border border-white/15 self-start lg:self-end backdrop-blur-md">
            {FILTERS.map((filter) => {
              const Icon = filter.icon
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#D4F700] text-slate-950 shadow-sm"
                      : "text-blue-100 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{filter.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Mobile Auto-Carousel (< md) */}
        <div
          className="md:hidden"
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <Carousel setApi={setMobileApi} opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {filteredItems.map((item) => (
                <CarouselItem key={item.src} className="basis-full">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(item)}
                    className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-left shadow-lg cursor-zoom-in aspect-[4/3] w-full"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className={`object-cover ${item.objectPos}`}
                      sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-[10px] font-bold text-[#D4F700] border border-white/15">
                        <Sparkles className="h-3 w-3" />
                        {item.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                      <h3 className="text-base font-extrabold text-white">{item.title}</h3>
                      <p className="text-xs text-slate-200 mt-0.5 line-clamp-2">{item.subtitle}</p>
                    </div>
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Mobile Carousel Controls & Dots */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => mobileApi?.scrollPrev()}
              aria-label="Previous photo"
              className="h-9 w-9 rounded-full bg-white/15 border border-white/20 text-white flex items-center justify-center active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: mobileCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => mobileApi?.scrollTo(idx)}
                  aria-label={`Go to photo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx + 1 === mobileCurrent ? "w-6 bg-[#D4F700]" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => mobileApi?.scrollNext()}
              aria-label="Next photo"
              className="h-9 w-9 rounded-full bg-white/15 border border-white/20 text-white flex items-center justify-center active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Photo Grid (>= md) */}
        <motion.div layout className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                key={item.src}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedImage(item)}
                className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-left shadow-lg hover:border-[#D4F700]/60 hover:shadow-2xl transition-all duration-300 cursor-zoom-in aspect-[4/3] w-full"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className={`object-cover ${item.objectPos} transition-transform duration-700 group-hover:scale-105`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Top Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-[10px] font-bold text-[#D4F700] border border-white/15">
                    <Sparkles className="h-3 w-3" />
                    {item.tag}
                  </span>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="h-8 w-8 rounded-full bg-slate-950/80 text-white flex items-center justify-center border border-white/15 backdrop-blur-md">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10">
                  <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#D4F700] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full bg-slate-950/80 text-white hover:bg-slate-800 flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/10] w-full bg-slate-950">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="p-5 sm:p-6 bg-slate-900 border-t border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4F700]">
                  {selectedImage.tag}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                  {selectedImage.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  {selectedImage.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
