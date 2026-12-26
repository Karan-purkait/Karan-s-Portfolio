"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Sparkles, Terminal, Code2, Database, BarChart3, LineChart, Bot, ChevronLeft, ChevronRight } from "lucide-react"
import SpotlightCard from "@/components/spotlight-card"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"

const marqueeTechs = [
  "Next.js", "React.js", "TypeScript", "Node.js", "Power BI", "SQL",
  "Python", "AWS (EC2, S3)", "Docker", "Linux", "PuTTY & SSH",
  "PostgreSQL", "MongoDB", "Bootstrap", "Material UI", "Tailwind CSS",
]

const skills = [
  {
    category: "Data Analytics & BI",
    icon: <BarChart3 className="h-5 w-5 text-[#D4F700]" />,
    color: "bg-white/10 border-white/20",
    items: [
      "Python (Pandas, NumPy)",
      "SQL (PostgreSQL, MySQL)",
      "Power BI",
      "Tableau",
      "Excel (Advanced, Pivot, DAX)",
      "Data Storytelling",
      "Exploratory Data Analysis (EDA)",
      "Matplotlib & Seaborn",
    ],
  },
  {
    category: "Software & Web Development",
    icon: <Code2 className="h-5 w-5 text-[#D4F700]" />,
    color: "bg-white/10 border-white/20",
    items: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "REST APIs",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI (MUI)",
      "HTML5 & CSS3",
      "Shadcn UI",
    ],
  },
  {
    category: "Data Engineering & Databases",
    icon: <Database className="h-5 w-5 text-[#D4F700]" />,
    color: "bg-white/10 border-white/20",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Data Pipelines / ETL",
      "Data Cleaning & Wrangling",
      "Schema Design",
      "Query Optimization",
      "Data Warehousing",
      "AWS S3 / BigQuery",
    ],
  },
  {
    category: "Statistical Analysis & ML",
    icon: <LineChart className="h-5 w-5 text-[#D4F700]" />,
    color: "bg-white/10 border-white/20",
    items: [
      "Hypothesis Testing",
      "A/B Testing",
      "Descriptive & Inferential Stats",
      "Scikit-Learn",
      "Regression & Classification",
      "Time-Series Forecasting",
      "Feature Engineering",
      "Data Modeling",
    ],
  },
  {
    category: "Cloud, Linux & DevOps",
    icon: <Terminal className="h-5 w-5 text-[#D4F700]" />,
    color: "bg-white/10 border-white/20",
    items: [
      "AWS (EC2, S3, IAM)",
      "Linux (Ubuntu, Bash)",
      "PuTTY & SSH",
      "Docker & Containers",
      "Nginx / PM2",
      "Git / GitHub & CI/CD",
      "Python / Java / C++",
      "Data Structures & Algorithms",
      "Postman / API Testing",
      "Jupyter Notebook",
    ],
  },
  {
    category: "AI & Prompt Engineering",
    icon: <Bot className="h-5 w-5 text-[#D4F700]" />,
    color: "bg-white/10 border-white/20",
    items: [
      "Prompt Engineering",
      "Generative AI",
      "RAG Pipelines",
      "LLMs (GPT-4, Gemini, Claude)",
      "LangChain",
      "Vector Databases",
      "Chain-of-Thought (CoT)",
      "AI Agent Workflows",
    ],
  },
]

export default function Skills() {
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
    <section id="skills" className="py-16 md:py-32 relative bg-[#4F73D9] text-white border-y border-white/10 overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-[90px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="max-w-2xl min-w-0"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-[#D4F700] backdrop-blur-md shadow-sm mb-6">
              <Sparkles className="h-4 w-4 text-[#D4F700]" />
              Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display mb-4">
              Skills & Tech Stack
            </h2>
            <p className="text-base sm:text-lg text-blue-100 font-medium">
              Bridging data analytics, full-stack software development, and modern AI engineering into a high-impact technical stack.
            </p>
          </motion.div>
        </div>

        {/* Innovative Continuous Tech Marquee */}
        <div className="relative mb-10 overflow-hidden rounded-2xl border border-white/15 bg-white/5 py-3 backdrop-blur-sm">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused] gap-3 px-3">
            {[...marqueeTechs, ...marqueeTechs].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4F700]" />
                {tech}
              </span>
            ))}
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
              {skills.map((skill) => (
                <CarouselItem key={skill.category} className="basis-full p-1">
                  <SpotlightCard className="h-full rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm shadow-md p-5" spotlightColor="rgba(255, 255, 255, 0.05)">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                        {skill.icon}
                      </div>
                      <h3 className="text-lg font-extrabold text-white leading-tight">{skill.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-blue-50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex items-center justify-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => mobileApi?.scrollPrev()}
              aria-label="Previous skill category"
              className="h-8 w-8 rounded-full bg-white/15 border border-white/20 text-white flex items-center justify-center active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: mobileCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => mobileApi?.scrollTo(idx)}
                  aria-label={`Go to skill ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx + 1 === mobileCurrent ? "w-6 bg-[#D4F700]" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => mobileApi?.scrollNext()}
              aria-label="Next skill category"
              className="h-8 w-8 rounded-full bg-white/15 border border-white/20 text-white flex items-center justify-center active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Grid (>= md) */}
        <motion.div
          className="hidden md:grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.1 }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.category}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                }
              }}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 shadow-md backdrop-blur-sm" spotlightColor="rgba(255, 255, 255, 0.05)">
                <div className="p-6 flex flex-col h-full justify-between">
                  <div>
                    <div className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl ${skill.color} border shadow-sm bg-white/10`}>
                      {skill.icon}
                    </div>
                    <h3 className="mb-4 text-xl font-bold text-white">{skill.category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-white/10 border border-white/10 px-3 py-1.5 text-xs font-semibold text-[#D4F700]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
