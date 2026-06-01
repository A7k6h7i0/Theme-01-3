import { motion, type Variants } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  type?: 'words' | 'chars' | 'lines'
  stagger?: number
}

const container = {
  hidden: { opacity: 0 },
  visible: (custom: { stagger: number; delay: number }) => ({
    opacity: 1,
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
}

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: -10 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

const charVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export function AnimatedText({ text, className, delay = 0, type = 'words', stagger = 0.05 }: AnimatedTextProps) {
  const words = text.split(' ')
  const chars = text.split('')

  if (type === 'chars') {
    return (
      <motion.span
        className={className}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={{ stagger, delay }}
        style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0 0.15em' }}
      >
        {chars.map((char, i) => (
          <motion.span key={i} variants={charVariant} style={{ display: 'inline-block' }}>
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.span>
    )
  }

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={{ stagger, delay }}
      style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0 0.3em' }}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordVariant} style={{ display: 'inline-block', overflow: 'hidden' }}>
          <motion.span style={{ display: 'inline-block' }}>{word}</motion.span>
        </motion.span>
      ))}
    </motion.span>
  )
}
