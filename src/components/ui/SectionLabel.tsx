import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  dark?: boolean
}

export function SectionLabel({ children, className, dark = true }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-widest uppercase',
        dark
          ? 'bg-violet-600/10 text-violet-400 border border-violet-500/20'
          : 'bg-blue-50 text-blue-600 border border-blue-100',
        className
      )}
    >
      <span className="w-1 h-4 rounded-full bg-current opacity-70" />
      {children}
    </motion.div>
  )
}
