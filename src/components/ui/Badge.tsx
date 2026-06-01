import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'gradient' | 'glass'
  dot?: boolean
}

export function Badge({ className, variant = 'default', dot, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase',
        {
          'bg-violet-600/20 text-violet-300 border border-violet-500/30': variant === 'default',
          'border border-current text-current': variant === 'outline',
          'bg-gradient-to-r from-violet-600/20 to-pink-600/20 text-violet-200 border border-violet-500/20': variant === 'gradient',
          'bg-white/5 text-white/70 border border-white/10 backdrop-blur-sm': variant === 'glass',
        },
        className
      )}
      {...props}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      )}
      {children}
    </span>
  )
}
