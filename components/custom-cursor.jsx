"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const ringX = useSpring(cursorX, { stiffness: 450, damping: 30, mass: 0.4 })
  const ringY = useSpring(cursorY, { stiffness: 450, damping: 30, mass: 0.4 })

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(pointer: coarse)").matches) return
    setEnabled(true)

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const handleMouseOver = (e) => {
      const target = e.target
      const hovering = Boolean(target?.closest?.("a, button"))
      setIsHovering((prev) => (prev !== hovering ? hovering : prev))
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseover", handleMouseOver, { passive: true })

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseover", handleMouseOver)
    }
  }, [cursorX, cursorY])

  if (!enabled) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#4F73D9]/50 pointer-events-none z-[9999] hidden md:block will-change-transform"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: isHovering ? 1.45 : 1,
          backgroundColor: isHovering ? "rgba(79, 115, 217, 0.1)" : "rgba(79, 115, 217, 0)",
        }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#4F73D9] pointer-events-none z-[9999] hidden md:block will-change-transform"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  )
}
