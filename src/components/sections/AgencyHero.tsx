import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, type TargetAndTransition, type Transition } from 'framer-motion'
import { RiArrowRightLine, RiPlayCircleLine, RiStarLine } from 'react-icons/ri'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const floatingImages = [
  {
    src: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&q=80',
    className: 'top-[15%] right-[8%] w-40 lg:w-56 rounded-2xl rotate-3',
    delay: 0,
    xDir: 0.3,
    yDir: 0.2,
    floatDelay: 0,
  },
  {
    src: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80',
    className: 'bottom-[20%] right-[18%] w-32 lg:w-44 rounded-2xl -rotate-6',
    delay: 0.3,
    xDir: -0.3,
    yDir: -0.2,
    floatDelay: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80',
    className: 'top-[40%] left-[3%] w-28 lg:w-36 rounded-2xl rotate-2 hidden lg:block',
    delay: 0.5,
    xDir: 0.2,
    yDir: 0.3,
    floatDelay: 2,
  },
]

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '12+', label: 'Years Experience' },
]

// Individual floating image component to safely use motion transforms
function FloatingImage({
  img,
  smoothMouseX,
  smoothMouseY,
}: {
  img: typeof floatingImages[0]
  smoothMouseX: ReturnType<typeof useSpring>
  smoothMouseY: ReturnType<typeof useSpring>
}) {
  const x = useTransform(smoothMouseX, (v) => v * img.xDir)
  const y = useTransform(smoothMouseY, (v) => v * img.yDir)

  return (
    <motion.div
      className={`absolute ${img.className} overflow-hidden shadow-2xl shadow-black/50`}
      initial={{ opacity: 0, scale: 0.8, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 + img.delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      style={{ x, y }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5 + img.floatDelay * 1.5, repeat: Infinity, ease: 'easeInOut', delay: img.floatDelay * 0.8 }}
      >
        <img src={img.src} alt="" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </motion.div>
    </motion.div>
  )
}

// Gradient orb with mouse parallax
function GradientOrb({
  className,
  background,
  animate: animateProps,
  transition: transitionProps,
  mouseX,
  mouseY,
  xFactor = 1,
  yFactor = 1,
}: {
  className: string
  background: string
  animate: TargetAndTransition
  transition: Transition
  mouseX: ReturnType<typeof useSpring>
  mouseY: ReturnType<typeof useSpring>
  xFactor?: number
  yFactor?: number
}) {
  const x = useTransform(mouseX, (v) => v * xFactor)
  const y = useTransform(mouseY, (v) => v * yFactor)

  return (
    <motion.div
      className={className}
      style={{ background, x, y }}
      animate={animateProps}
      transition={transitionProps}
    />
  )
}

export function AgencyHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })

  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacityScroll = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scaleScroll = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      mouseX.set((e.clientX / innerWidth - 0.5) * 30)
      mouseY.set((e.clientY / innerHeight - 0.5) * 20)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]"
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <GradientOrb
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full"
          background="radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)"
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          mouseX={smoothMouseX}
          mouseY={smoothMouseY}
          xFactor={1}
          yFactor={1}
        />
        <GradientOrb
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full"
          background="radial-gradient(circle, rgba(219,39,119,0.25) 0%, transparent 70%)"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          mouseX={smoothMouseX}
          mouseY={smoothMouseY}
          xFactor={-0.5}
          yFactor={-0.5}
        />
        <motion.div
          className="absolute top-[30%] right-[30%] w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Main content */}
      <motion.div
        style={{ y: yParallax, opacity: opacityScroll, scale: scaleScroll }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="mb-8 flex justify-center"
          >
            <Badge variant="gradient" dot className="text-sm px-4 py-2">
              Award-Winning Creative Agency
            </Badge>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="mb-6"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight">
              We Create
              <br />
              <span className="relative inline-block">
                <span className="gradient-text-agency">Digital Magic</span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-red-500 to-pink-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                />
              </span>
              <br />
              <span className="text-stroke text-white/20">That Converts</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg lg:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            We craft immersive digital experiences that transform brands into legends.
            From strategy to execution, we build futures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button variant="gradient" size="lg" icon={<RiArrowRightLine />}>
              Start a Project
            </Button>
            <Button variant="glass" size="lg" icon={<RiPlayCircleLine />} iconPosition="left">
              Watch Showreel
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center justify-center gap-8 lg:gap-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="text-3xl lg:text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Floating images */}
      {floatingImages.map((img, i) => (
        <FloatingImage key={i} img={img} smoothMouseX={smoothMouseX} smoothMouseY={smoothMouseY} />
      ))}

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-white/30 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: '0%' }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Stars decoration */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: `${15 + i * 12}%`, left: `${5 + i * 15}%` }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        >
          <RiStarLine className="text-white/10 w-3 h-3" />
        </motion.div>
      ))}
    </section>
  )
}
