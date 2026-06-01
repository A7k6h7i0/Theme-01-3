import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient' | 'glass'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  loading?: boolean
  asChild?: boolean
  href?: string
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50',
  secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm',
  outline: 'border-2 border-violet-600 text-violet-600 hover:bg-violet-600 hover:text-white',
  ghost: 'text-current hover:bg-white/10',
  gradient: 'text-white bg-gradient-to-r from-violet-600 via-pink-600 to-amber-500 hover:opacity-90 shadow-lg shadow-violet-500/30',
  glass: 'bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-md',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
  xl: 'px-10 py-5 text-xl gap-3',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', icon, iconPosition = 'right', loading, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className={cn(
          'relative inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 cursor-pointer select-none overflow-hidden group',
          variantStyles[variant],
          sizeStyles[size],
          loading && 'opacity-70 cursor-wait',
          className
        )}
        disabled={loading}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {/* Shimmer effect */}
        <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
        
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        
        {icon && iconPosition === 'left' && <span className="relative z-10">{icon}</span>}
        <span className="relative z-10">{children}</span>
        {icon && iconPosition === 'right' && (
          <motion.span
            className="relative z-10"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            {icon}
          </motion.span>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
