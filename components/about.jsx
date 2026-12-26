"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Code, BarChart3, Award, BookOpen, Terminal, Database, ArrowUpRight, MapPin } from "lucide-react"
import Image from "next/image"
import SpotlightCard from "@/components/spotlight-card"
import { Button } from "@/components/ui/button"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // 3D Tilt for Image
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"])

  const handleMouseMove = (e) => {
    // Disable 3D tilt interaction on touch devices (coarse pointers)
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX / rect.width - 0.5)
    y.set(e.clientY / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const metrics = [
    { 
      icon: <Code className="h-4 w-4 sm:h-5 sm:w-5 text-[#4F73D9]" />, 
      value: "15+", 
      label: "Projects Built", 
      desc: "Web apps, tools, and platforms.",
      color: "rgba(79, 115, 217, 0.04)" 
    },
    { 
      icon: <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-[#4F73D9]" />, 
      value: "20+", 
      label: "Pipelines & Dashboards", 
      desc: "BI reports, ETL & analytics.",
      color: "rgba(79, 115, 217, 0.04)" 
    },
    { 
      icon: <Award className="h-4 w-4 sm:h-5 sm:w-5 text-[#4F73D9]" />, 
      value: "25+", 
      label: "Skills Mastered", 
      desc: "Tech and data capabilities.",
      color: "rgba(79, 115, 217, 0.04)" 
    },
    { 
      icon: <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-[#4F73D9]" />, 
      value: "1+", 
      label: "Year Exp", 
      desc: "In software engineering & data.",
      color: "rgba(79, 115, 217, 0.04)" 
    },
  ]

  const pillars = [
    {
      icon: <Terminal className="h-4 w-4 text-[#4F73D9]" />,
      title: "Full-Stack Engineering",
      desc: "Production Next.js, React, Node.js & cloud-hosted platforms built for speed and scale.",
    },
    {
      icon: <Database className="h-4 w-4 text-[#4F73D9]" />,
      title: "Data & BI Intelligence",
      desc: "Power BI dashboards, SQL modeling & ETL pipelines that turn raw metrics into clarity.",
    },
  ]

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden bg-white border-y border-slate-100">
      {/* Subtle Background Grid & Ambient Glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/2 -left-24 w-[520px] h-[520px] bg-[#4F73D9]/[0.06] rounded-full blur-[110px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#D4F700]/[0.08] rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="lg:col-span-5 relative group cursor-none min-w-0 w-full"
          >
            <div className="relative aspect-[4/5] w-full max-w-[440px] mx-auto rounded-3xl sm:rounded-[2.5rem] overflow-hidden border border-slate-200/80 shadow-2xl shadow-blue-950/[0.08] bg-slate-50">
              <Image
                src="/abt.jpg"
                alt="Karan Purkait - About Me, Education, and Tech Background"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent z-10" />

              {/* Floating glassmorphic counter on the image */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 rounded-2xl bg-white/95 border border-black/[0.06] px-4 py-3 shadow-xl backdrop-blur-md"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#4F73D9] leading-none">100%</div>
                  <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-1">Dedication</div>
                </div>
              </motion.div>

              {/* Bottom Identity Card inside Portrait */}
              <div
                className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-20 rounded-2xl bg-slate-950/75 border border-white/15 p-4 backdrop-blur-md text-white shadow-lg"
                style={{ transform: "translateZ(25px)" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#D4F700]">
                      <span className="h-2 w-2 rounded-full bg-[#D4F700] animate-pulse" />
                      Available for Impactful Projects
                    </div>
                    <div className="text-sm sm:text-base font-extrabold mt-0.5">Karan Purkait</div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-300 mt-0.5">
                      <MapPin className="h-3 w-3 text-[#D4F700]" />
                      India · Software Dev & Data Analyst
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Glow */}
            <div className="absolute inset-0 bg-[#4F73D9]/15 blur-[70px] -z-10 opacity-60 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Text & Metrics Column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 space-y-6 sm:space-y-8 min-w-0 w-full"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-2 text-sm font-semibold text-[#4F73D9] backdrop-blur-md shadow-sm">
                <Sparkles className="h-4 w-4" />
                About Me · The Mindset
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display leading-[1.12] tracking-tight">
                Bridging Software <span className="text-[#4F73D9]">Engineering</span> with Data Intelligence.
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
                I help organizations innovate and scale. As a software developer, I craft clean codebases, responsive web applications, and resilient backends. As a data analyst, I uncover trends, structure relational databases, and build dashboards that empower strategic decisions.
              </p>
            </div>

            {/* Two-Pillar Highlight Strip */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 hover:bg-white hover:border-[#4F73D9]/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="h-8 w-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900">{pillar.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

            {/* Metrics Grid */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.2 }
                }
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {metrics.map((metric, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                  }}
                >
                  <SpotlightCard
                    className="rounded-2xl h-full border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#4F73D9]/30 transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5 group"
                    spotlightColor={metric.color}
                  >
                    <div className="p-3.5 sm:p-4 flex flex-col justify-between h-full">
                      <div>
                        <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-slate-200/70 mb-2.5 group-hover:scale-105 group-hover:border-[#4F73D9]/30 transition-all duration-300">
                          {metric.icon}
                        </div>
                        <h4 className="text-2xl font-black text-slate-900 leading-none mb-1">{metric.value}</h4>
                        <div className="text-xs font-bold text-slate-800 mb-1">{metric.label}</div>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug">{metric.desc}</p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>

            {/* Quick Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                className="rounded-full bg-[#4F73D9] hover:bg-[#3D5DB3] text-white font-bold px-6 py-5 text-sm shadow-md hover:shadow-lg transition-all"
                asChild
              >
                <a href="/KaranPurkaitResume.pdf" target="_blank" rel="noopener noreferrer">
                  View Resume <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-bold px-6 py-5 text-sm"
                asChild
              >
                <a href="#projects">Explore Shipped Work</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
