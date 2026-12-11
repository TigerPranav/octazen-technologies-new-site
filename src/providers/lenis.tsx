'use client'

import BlurEffect from '@/components/blur-effect'
import FollowCursor from '@/components/followCursor'
import { ReactLenis } from 'lenis/react'
import { LazyMotion, domAnimation } from "motion/react"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  const frame = (
    <>
      <BlurEffect />
      <FollowCursor />
      {children}
    </>
  )

  return (
    <LazyMotion features={domAnimation}>
      {reduceMotion || pathname === "/" ? frame : (
        <ReactLenis root options={{ duration: 1.3 }}>
          {frame}
        </ReactLenis>
      )}
    </LazyMotion>
  )
}