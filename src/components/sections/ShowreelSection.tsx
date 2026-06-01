import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { RiPlayFill, RiPauseFill, RiFullscreenLine } from 'react-icons/ri'

const showcaseImages = [
  'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&q=90',
  'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?w=1200&q=90',
  'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1200&q=90',
]

export function ShowreelSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])

  return (
    <section ref={containerRef} className="py-16 bg-[#0a0a0f] overflow-hidden">
      <motion.div
        style={{ scale, opacity }}
        className="max-w-7xl mx-auto px-6 lg:px-10"
      >
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-video group cursor-pointer"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {/* Background image */}
          <img
            src={showcaseImages[0]}
            alt="Agency showreel"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/60 via-black/30 to-pink-900/40" />

          {/* Scan lines effect */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.4) 2px, rgba(255,255,255,0.4) 4px)',
            }}
          />

          {/* Center play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="w-20 h-20 lg:w-28 lg:h-28 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: isPlaying ? '0 0 0 0 rgba(124,58,237,0)' : ['0 0 0 0 rgba(124,58,237,0.5)', '0 0 0 40px rgba(124,58,237,0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {isPlaying ? (
                <RiPauseFill className="text-white text-4xl lg:text-5xl" />
              ) : (
                <RiPlayFill className="text-white text-4xl lg:text-5xl ml-2" />
              )}
            </motion.div>
          </div>

          {/* Bottom info bar */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 flex items-center justify-between"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-white font-bold text-lg lg:text-xl">Agency Showreel 2026</p>
              <p className="text-white/50 text-sm">3 min · HD · Creative Portfolio</p>
            </div>
            <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <RiFullscreenLine className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-lg" />
        </div>
      </motion.div>
    </section>
  )
}
