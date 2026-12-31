"use client"

import { motion, useMotionValue, useTransform, useSpring, useScroll } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Github, Linkedin, FileText, Code2, BarChart3, Layers } from "lucide-react"
import Image from "next/image"
import Magnetic from "@/components/magnetic"

export default function Hero() {
  const { scrollY } = useScroll()
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    const element = document.getElementById(sectionId)

    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-14 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 overflow-hidden bg-[#4F73D9] text-white">
      {/* Decorative Blob */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[5%] top-[15%] h-[350px] w-[350px] rounded-full bg-white/[0.04] blur-[100px] animate-pulse" />
        <div className="absolute right-[5%] bottom-[15%] h-[350px] w-[350px] rounded-full bg-white/[0.03] blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 w-full">
        <div className="grid items-center gap-10 lg:gap-12 lg:grid-cols-12">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 items-start text-left min-w-0 w-full"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-[#D4F700] backdrop-blur-md shadow-sm">
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#D4F700] animate-spin flex-shrink-0" style={{ animationDuration: "3s" }} />
                <span>Open for high-impact roles</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4">
              <h1 className="font-display text-[28px] sm:text-5xl leading-[1.14] text-white lg:text-[56px] xl:text-[64px] font-extrabold tracking-tight break-words max-w-2xl">
                Engineering Systems & Unlocking <span className="text-[#D4F700] italic font-serif">Insights</span> through Tech & Data.
              </h1>
              <p className="max-w-xl text-sm sm:text-lg md:text-xl leading-relaxed text-blue-100 font-medium">
                I'm <span className="text-white font-bold">Karan Purkait</span>, a passionate <span className="text-[#D4F700] font-bold">Software Developer</span> and <span className="text-[#D4F700] font-bold">Data Analyst</span>. I build scalable full-stack web platforms, design automated data pipelines, and extract actionable insights to solve complex real-world problems.
              </p>
            </motion.div>

            {/* Dual CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full">
              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto group rounded-full bg-[#D4F700] text-slate-950 hover:bg-[#c2e300] px-6 py-5 sm:px-8 sm:py-7 text-sm sm:text-base font-bold shadow-[0_10px_25px_-5px_rgba(212,247,0,0.3)] hover:shadow-[0_15px_30px_-5px_rgba(212,247,0,0.4)] transition-all duration-300 border border-transparent"
                  onClick={(e) => scrollToSection(e, "projects")}
                >
                  View Work
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Magnetic>

              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full border-white/20 bg-white/10 px-6 py-5 sm:px-8 sm:py-7 text-sm sm:text-base font-semibold text-white hover:bg-white/20 shadow-sm transition-all duration-300"
                  onClick={(e) => scrollToSection(e, "contact")}
                >
                  Let's Talk
                </Button>
              </Magnetic>
            </motion.div>

            {/* Quick Links: GitHub, LinkedIn, Resume */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
              <a
                href="https://github.com/Karan-purkait"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-blue-50 hover:bg-white/20 hover:text-white transition-all backdrop-blur-md"
              >
                <Github className="h-3.5 w-3.5 text-[#D4F700]" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/karan-purkait"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-blue-50 hover:bg-white/20 hover:text-white transition-all backdrop-blur-md"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#D4F700]" />
                LinkedIn
              </a>
              <a
                href="/KaranPurkaitResume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-blue-50 hover:bg-white/20 hover:text-white transition-all backdrop-blur-md"
              >
                <FileText className="h-3.5 w-3.5 text-[#D4F700]" />
                Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Interactive 3D Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center lg:justify-end p-0 sm:p-4 md:p-6 min-w-0 w-full"
            style={{ perspective: "2000px" }}
          >
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative p-2 sm:p-6 md:p-8"
            >
              {/* Background gradient aura */}
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-white/10 to-transparent blur-3xl" />

              {/* Center Portrait */}
              <motion.div
                className="relative z-10"
                style={{
                  z: 40,
                  y: useTransform(scrollY, [0, 1000], [0, -30])
                }}
              >
                {/* Pulsing Back Glow */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#4F73D9] via-indigo-500 to-[#D4F700] opacity-25 blur-2xl group-hover:opacity-40 transition-opacity duration-700 animate-pulse" />

                {/* Rotating Neon Ring */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#4F73D9] via-[#D4F700] to-[#4F73D9] opacity-80 blur-[1.5px] animate-[spin_8s_linear_infinite]" />

                <div className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[420px] lg:w-[420px] xl:h-[440px] xl:w-[440px] rounded-full overflow-hidden border-4 border-white/30 shadow-[0_30px_100px_rgba(0,0,0,0.3)] bg-slate-950">
                  <Image
                    src="/mypic.jpeg"
                    alt="Karan Purkait - Software Developer & Data Analyst"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent z-10" />
                </div>

                {/* Floating Glassmorphic Tech & Impact Badges (Desktop md+) */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden md:flex items-center gap-2.5 absolute -top-2 -left-4 z-20 rounded-2xl border border-white/20 bg-slate-950/75 px-4 py-2.5 backdrop-blur-md shadow-xl"
                  style={{ transform: "translateZ(60px)" }}
                >
                  <div className="h-8 w-8 rounded-xl bg-[#D4F700]/15 border border-[#D4F700]/30 flex items-center justify-center">
                    <Code2 className="h-4 w-4 text-[#D4F700]" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white">Full-Stack Dev</div>
                    <div className="text-[10px] text-blue-200">Next.js · Node · AWS</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="hidden md:flex items-center gap-2.5 absolute bottom-10 -right-6 z-20 rounded-2xl border border-white/20 bg-slate-950/75 px-4 py-2.5 backdrop-blur-md shadow-xl"
                  style={{ transform: "translateZ(60px)" }}
                >
                  <div className="h-8 w-8 rounded-xl bg-[#D4F700]/15 border border-[#D4F700]/30 flex items-center justify-center">
                    <BarChart3 className="h-4 w-4 text-[#D4F700]" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-white">Data & BI</div>
                    <div className="text-[10px] text-blue-200">Power BI · SQL · Python</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="hidden md:flex items-center gap-2 absolute bottom-2 left-2 z-20 rounded-full border border-white/20 bg-white/95 px-3.5 py-1.5 backdrop-blur-md shadow-lg"
                  style={{ transform: "translateZ(50px)" }}
                >
                  <Layers className="h-3.5 w-3.5 text-[#4F73D9]" />
                  <span className="text-[11px] font-extrabold text-slate-900">10+ Shipped Systems</span>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Mobile-only compact capability strip */}
            <div className="flex md:hidden flex-wrap justify-center gap-2 mt-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                <Code2 className="h-3.5 w-3.5 text-[#D4F700]" />
                Full-Stack Dev
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                <BarChart3 className="h-3.5 w-3.5 text-[#D4F700]" />
                Power BI & SQL
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: useTransform(scrollY, [0, 100], [1, 0]) }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-blue-200">Scroll</div>
        <div className="h-10 w-5 rounded-full border border-white/20 p-1 flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-[#D4F700]"
          />
        </div>
      </motion.div>
    </section>
  )
}
