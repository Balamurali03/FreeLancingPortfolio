import { motion } from 'framer-motion'

export function CinematicTitle({ text, className, style, delay = 0, color }) {
  const words = text.split(' ')

  return (
    <span className={className} style={{ display: 'block', overflow: 'hidden', ...style }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.06,
            ease: [0.16, 1, 0.3, 1]
          }}
          style={{
            display: 'inline-block',
            marginRight: '0.25em',
            color: color
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

export function SlideReveal({ children, delay = 0, direction = 'up', className, style }) {
  const variants = {
    up:    { y: 40, opacity: 0 },
    down:  { y: -40, opacity: 0 },
    left:  { x: 40, opacity: 0 },
    right: { x: -40, opacity: 0 },
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={variants[direction]}
      whileInView={{ y: 0, x: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerContainer({ children, stagger = 0.1, delay = 0, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
      }}
    >
      {children}
    </motion.div>
  )
}

export function MaskedReveal({ children, delay = 0, className, style }) {
  return (
    <div className={className} style={{ overflow: 'hidden', ...style }}>
      <motion.div
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
