import { useScrollProgress } from '../hooks/useScroll.js'
import { motion, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const progress = useScrollProgress()
  const spring = useSpring(progress, { stiffness: 400, damping: 40 })

  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0,
        height: 2, zIndex: 9999,
        background: 'linear-gradient(90deg, #00d4ff, #c9a84c)',
        transformOrigin: 'left',
        scaleX: spring,
        boxShadow: '0 0 10px rgba(0,212,255,0.5)'
      }}
    />
  )
}
