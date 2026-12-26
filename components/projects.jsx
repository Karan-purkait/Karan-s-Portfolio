"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { ExternalLink, Github, Sparkles, Layers, BarChart3, Code2, Maximize2, X, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import SpotlightCard from "@/components/spotlight-card"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"

const projects = [
  {
    title: "Xadir–Talia Systems",
    category: "development",
    categories: ["development"],
    description: "Developed a fintech utility vending platform for Xadir–Talia Systems by integrating the VTPass payment gateway to enable real-time electricity token vending, airtime recharge, mobile data purchases, and digital payment services with a scalable admin portal.",
    image: "/xadir-talia.jpg",
    tags: ["React.js", "Node.js", "Express.js", "VTPass API", "MongoDB", "REST APIs"],
    liveLink: "https://xadir-talia.com",
    githubLink: "#",
  },
  {
    title: "KRIT Consultancy",
    category: "development",
    categories: ["development", "data"],
    description: "Developed a modern, responsive corporate platform for KRIT Consultancy, showcasing AI, Cloud, Data Analytics, Robotics & IoT solutions with an intuitive user experience, telemetry dashboards, and optimized performance.",
    image: "/krit-consultancy.jpg",
    tags: ["React", "Tailwind CSS", "Data Analytics", "Cloud Arch", "UI/UX"],
    liveLink: "https://kritconsultancy.com",
    githubLink: "#",
  },
  {
    title: "UNIDUS",
    category: "development",
    categories: ["development", "data"],
    description: "Engineered an integrated solutions and services web platform for UNIDUS (unidus.co.in), featuring property and facility management systems, building automation dashboards, security telemetry, and automated operational pipelines.",
    image: "/unidus.jpg",
    tags: ["Next.js", "Facility Telemetry", "IoT Systems", "React", "Tailwind CSS"],
    liveLink: "https://unidus.co.in",
    githubLink: "#",
  },
  {
    title: "SynXcloud Consultancy Services",
    category: "development",
    categories: ["development"],
    description: "Designed and developed the corporate company website for SynXcloud Consultancy Services, showcasing custom software development, modern web & mobile engineering, AI automation, and cloud infrastructure solutions.",
    image: "/synxcloud.jpg",
    tags: ["Next.js", "React", "Cloud Architecture", "AI Automation", "Tailwind CSS"],
    liveLink: "https://synxcloud.in/",
    githubLink: "#",
  },
  {
    title: "TitanoOS Telemetry",
    category: "data",
    categories: ["data", "development"],
    description: "A comprehensive fleet management and robotics telemetry platform featuring real-time telemetry streaming, sensor log analytics, historical playback, and automated time-series data ingestion jobs.",
    image: "/titano-os.jpg",
    tags: ["Next.js", "Data Telemetry", "Node.js", "AWS S3", "Time-Series Data"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "Retail Sales & Outlet Analytics",
    category: "data",
    categories: ["data"],
    description: "Interactive Power BI data analysis dashboard for quick-commerce retail operations, tracking $1.20M in total sales across 8,523 items with dynamic analysis by outlet location, size, fat content, and item category.",
    image: "/retail-outlet-analytics.png",
    tags: ["Power BI", "Data Analysis", "DAX", "KPI Modeling", "Retail Analytics"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "Sales Data Analysis & BI Dashboard",
    category: "data",
    categories: ["data"],
    description: "Multi-page Power BI executive analytics suite tracking ₹461.26 Cr in net sales, ₹132.62 Cr profit (28.8% margin), and 60,000 transactions across Overview, Sales, Customers, Products, Regional & Ops, and Transactions.",
    image: "/enterprise-bi-overview.png",
    tags: ["Power BI", "DAX", "Data Analysis", "KPI Modeling", "Business Intelligence"],
    liveLink: "#",
    githubLink: "https://github.com/Karan-purkait/Sales-Data-Analysis-Business-Intelligence-Dashboard-",
  },
  {
    title: "Creative Aadhar",
    category: "development",
    categories: ["development"],
    description: "Developed a full-stack website and e-commerce platform (Creative Mart) for Creative Aadhar, showcasing art experiences, hands-on workshops, donation initiatives, and an online store for art supplies.",
    image: "/creative-aadhar.jpg",
    tags: ["Next.js", "React", "E-Commerce", "Tailwind CSS", "UI/UX"],
    liveLink: "https://www.creativeaadhar.com/",
    githubLink: "#",
  },
  {
    title: "BECS Store",
    category: "development",
    categories: ["development"],
    description: "Developed an e-commerce platform for BECS to enable customers to browse and purchase electronics components, IoT devices, automation hardware, development boards, and smart kits with an integrated secure checkout flow.",
    image: "/becs-store.jpg",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
    liveLink: "https://store.becsofficial.com/",
    githubLink: "#",
  },
  {
    title: "BECS Training Institute (EduVerse)",
    category: "development",
    categories: ["development"],
    description: "Developed a modern, responsive EdTech and learning management platform for BECS EduVerse to showcase courses, manage professional training cohorts, and track student enrollment analytics.",
    image: "/becs-eduverse.jpg",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Learning Analytics", "Tailwind CSS"],
    liveLink: "https://eduverse.becsofficial.com/",
    githubLink: "#",
  },
  {
    title: "BECS Corporate Website",
    category: "development",
    categories: ["development"],
    description: "Developed the official corporate website for BECS to showcase the company's capabilities in electronics engineering, industrial automation, IoT, embedded systems, consultancy, and technical training.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveLink: "https://www.becsofficial.com/",
    githubLink: "#",
  },
  {
    title: "Happy Care AI Platform",
    category: "data",
    categories: ["data", "development"],
    description: "An AI-enabled disease prediction and clinical data analytics platform integrated with a comprehensive healthcare management system for patient telemetry and diagnostic insights.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    tags: ["AI/ML", "Python", "Data Analytics", "Healthcare Tech", "React"],
    liveLink: "#",
    githubLink: "#",
  }
]

const FILTERS = [
  { id: "all", label: "All Projects", icon: Layers },
  { id: "development", label: "Web & Full-Stack", icon: Code2 },
  { id: "data", label: "Data & BI Analytics", icon: BarChart3 },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeFilter, setActiveFilter] = useState("all")
  const [selectedProject, setSelectedProject] = useState(null)
  const [mobileApi, setMobileApi] = useState(null)
  const [mobileCurrent, setMobileCurrent] = useState(0)
  const [mobileCount, setMobileCount] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter((p) => p.categories?.includes(activeFilter) || p.category === activeFilter)

  const displayProjects = [
    ...filteredProjects,
    {
      title: "More Systems Coming Soon",
      isPlaceholder: true,
      description: "Several technical platforms, automated data pipelines, and machine learning solutions are currently in active development. Architecture diagrams and case studies will be posted regularly.",
      image: "",
      tags: ["Data Pipelines", "Active Dev", "AI Analytics", "Cloud Systems"],
      liveLink: "#",
      githubLink: "#",
    }
  ]

  const getCategoryCount = (id) => {
    if (id === "all") return projects.length
    return projects.filter((p) => p.categories?.includes(id) || p.category === id).length
  }

  useEffect(() => {
    if (!mobileApi) return
    setMobileCount(mobileApi.scrollSnapList().length)
    setMobileCurrent(mobileApi.selectedScrollSnap() + 1)
    mobileApi.on("select", () => {
      setMobileCurrent(mobileApi.selectedScrollSnap() + 1)
    })
  }, [mobileApi, activeFilter])

  useEffect(() => {
    if (!mobileApi || isPaused) return
    const timer = setInterval(() => {
      if (mobileApi.canScrollNext()) {
        mobileApi.scrollNext()
      } else {
        mobileApi.scrollTo(0)
      }
    }, 4500)
    return () => clearInterval(timer)
  }, [mobileApi, isPaused])

  return (
    <section id="projects" className="py-16 md:py-32 relative bg-white text-[#0F172A] border-y border-slate-100 overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-500/[0.02] rounded-full blur-[100px] -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        {/* Header Section & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-10 md:mb-14">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="max-w-2xl min-w-0"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#4F73D9] backdrop-blur-md shadow-sm mb-5 sm:mb-6">
              <Sparkles className="h-4 w-4 text-[#4F73D9]" />
              Selected Works · {projects.length} Shipped Systems
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display mb-3 sm:mb-4">
              Featured Projects & Systems
            </h2>
            <p className="text-base sm:text-lg text-slate-500 font-medium">
              Explore a complete portfolio of production web platforms, e-commerce systems, cloud architectures, and BI analytics dashboards.
            </p>
          </motion.div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-100/80 border border-slate-200/70 self-start lg:self-end max-w-full">
            {FILTERS.map((filter) => {
              const Icon = filter.icon
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#4F73D9] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{filter.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${isActive ? "bg-white/20 text-white" : "bg-slate-200/80 text-slate-600"
                      }`}
                  >
                    {getCategoryCount(filter.id)}
                  </span>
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
              {displayProjects.map((project) => (
                <CarouselItem key={project.title} className="basis-full p-1">
                  {project.isPlaceholder ? (
                    <SpotlightCard className="h-full rounded-2xl border-2 border-dashed border-[#4F73D9]/30 bg-blue-50/30 p-6 flex flex-col justify-between gap-6 min-h-[360px]" spotlightColor="rgba(79, 115, 217, 0.08)">
                      <div className="space-y-4">
                        <div className="h-12 w-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#4F73D9]">
                          <Sparkles className="h-6 w-6 text-[#4F73D9] animate-pulse" />
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-900">Have a Project in Mind?</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Need a scalable web platform, e-commerce store, or Power BI analytics suite? Let's turn your requirements into a production-ready system.
                        </p>
                      </div>
                      <Button size="sm" className="w-fit rounded-full bg-[#4F73D9] text-white font-bold text-xs" asChild>
                        <a href="#contact">
                          Start a Conversation <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </SpotlightCard>
                  ) : (
                    <SpotlightCard className="h-full rounded-2xl border border-slate-200/80 bg-slate-50/70 shadow-sm overflow-hidden flex flex-col" spotlightColor="rgba(79, 115, 217, 0.05)">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Preview ${project.title} screenshot`}
                        className="relative aspect-video w-full overflow-hidden bg-slate-100 text-left"
                      >
                        <Image
                          src={project.image}
                          alt={`${project.title} - Project by Karan Purkait`}
                          fill
                          className="object-cover"
                          sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-slate-900/10" />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-[10px] font-bold text-white border border-white/15">
                            {project.category === "data" ? "Data & BI" : "Full-Stack Web"}
                          </span>
                        </div>
                        {project.liveLink !== "#" && (
                          <div className="absolute top-3 right-3 z-10">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-[10px] font-bold text-emerald-300 border border-emerald-400/25">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Live
                            </span>
                          </div>
                        )}
                      </button>
                      <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.slice(0, 4).map((tag) => (
                              <span key={tag} className="px-2 py-0.5 rounded-lg bg-blue-50 border border-blue-100 text-[10px] font-bold text-[#4F73D9]">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{project.description}</p>
                        </div>
                        <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
                          {project.liveLink !== "#" ? (
                            <Button size="sm" className="rounded-full bg-[#4F73D9] text-white font-bold text-xs" asChild>
                              <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                                Live Demo <ExternalLink className="ml-1 h-3 w-3" />
                              </a>
                            </Button>
                          ) : (
                            <span className="text-[11px] font-bold text-slate-400">Live Demo Private</span>
                          )}
                          {project.githubLink !== "#" ? (
                            <Button size="sm" variant="outline" className="rounded-full border-slate-200 bg-white text-slate-700 text-xs font-bold" asChild>
                              <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                                GitHub <Github className="ml-1 h-3 w-3" />
                              </a>
                            </Button>
                          ) : (
                            <span className="text-[11px] font-bold text-slate-400 ml-auto">Codebase Private</span>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  )}
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex items-center justify-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => mobileApi?.scrollPrev()}
              aria-label="Previous project"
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
                  aria-label={`Go to project ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx + 1 === mobileCurrent ? "w-6 bg-[#4F73D9]" : "w-2 bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => mobileApi?.scrollNext()}
              aria-label="Next project"
              className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Projects Grid (>= md) */}
        <motion.div layout className="hidden md:grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {displayProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {project.isPlaceholder ? (
                  <SpotlightCard className="h-full rounded-2xl border-2 border-dashed border-[#4F73D9]/30 bg-blue-50/30 hover:bg-blue-50/50 transition-all duration-300 shadow-sm hover:shadow-md p-6 flex flex-col justify-between gap-6 min-h-[380px] group" spotlightColor="rgba(79, 115, 217, 0.08)">
                    <div className="space-y-4">
                      <div className="h-12 w-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#4F73D9] group-hover:scale-110 transition-transform duration-300">
                        <Sparkles className="h-6 w-6 text-[#4F73D9] animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#4F73D9] transition-colors duration-300">
                          Have a Project in Mind?
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Need a scalable web platform, e-commerce store, or Power BI analytics suite? Let's turn your requirements into a production-ready system.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-100 text-[10px] font-bold text-[#4F73D9]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button size="sm" className="w-fit rounded-full bg-[#4F73D9] hover:bg-[#3D5DB3] text-white font-bold text-xs shadow-sm" asChild>
                      <a href="#contact">
                        Start a Conversation <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </SpotlightCard>
                ) : (
                  <SpotlightCard className="h-full rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#4F73D9]/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/[0.06] hover:-translate-y-1 overflow-hidden flex flex-col group" spotlightColor="rgba(79, 115, 217, 0.05)">
                    {/* Project Image (Click to Preview Full-Screen) */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Preview ${project.title} screenshot`}
                      className="relative aspect-video w-full overflow-hidden bg-slate-100 cursor-zoom-in text-left"
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} - Project by Karan Purkait`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-slate-900/10 opacity-70" />

                      {/* Category Pill */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-[10px] font-bold text-white border border-white/15 shadow-sm">
                          {project.categories?.includes("data") && project.categories?.includes("development")
                            ? "Full-Stack & Data"
                            : project.category === "data"
                              ? "Data & BI"
                              : "Full-Stack Web"}
                        </span>
                      </div>

                      {/* Live Status Badge */}
                      {project.liveLink !== "#" && (
                        <div className="absolute top-3 right-3 z-10">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-[10px] font-bold text-emerald-300 border border-emerald-400/25 shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Live
                          </span>
                        </div>
                      )}

                      {/* Hover Zoom Hint */}
                      <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold backdrop-blur-md">
                          <Maximize2 className="h-3 w-3" />
                          Expand
                        </span>
                      </div>
                    </button>

                    {/* Content details */}
                    <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span key={tag} className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-100 text-[10px] font-bold text-[#4F73D9]">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#4F73D9] transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                        {project.liveLink !== "#" ? (
                          <Button size="sm" className="rounded-full bg-[#4F73D9] hover:bg-[#3D5DB3] text-white font-bold text-xs shadow-sm" asChild>
                            <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                              Live Demo <ExternalLink className="ml-1 h-3.5 w-3.5" />
                            </a>
                          </Button>
                        ) : (
                          <span className="text-[11px] font-bold text-slate-400">Live Demo Private</span>
                        )}

                        {project.githubLink !== "#" ? (
                          <Button size="sm" variant="outline" className="rounded-full border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-bold" asChild>
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                              GitHub <Github className="ml-1 h-3.5 w-3.5" />
                            </a>
                          </Button>
                        ) : (
                          <span className="text-[11px] font-bold text-slate-400 ml-auto">Codebase Private</span>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-slate-900 border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full bg-slate-950/80 text-white hover:bg-slate-800 flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-video w-full bg-slate-950">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white border-t border-white/10">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold">{selectedProject.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">{selectedProject.description}</p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  {selectedProject.liveLink !== "#" && (
                    <Button size="sm" className="rounded-full bg-[#4F73D9] hover:bg-[#3D5DB3] text-white font-bold text-xs" asChild>
                      <a href={selectedProject.liveLink} target="_blank" rel="noopener noreferrer">
                        Live Demo <ExternalLink className="ml-1 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                  {selectedProject.githubLink !== "#" && (
                    <Button size="sm" variant="outline" className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 text-xs font-bold" asChild>
                      <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">
                        GitHub <Github className="ml-1 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
