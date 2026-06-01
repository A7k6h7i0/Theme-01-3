import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiCheckLine, RiCloseLine, RiStarFill } from 'react-icons/ri'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Starter',
    price: { monthly: 29, annual: 19 },
    description: 'Perfect for small teams getting started',
    features: [
      { text: 'Up to 5 team members', included: true },
      { text: '10GB storage', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Email support', included: true },
      { text: 'Custom domain', included: false },
      { text: 'Advanced integrations', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: 'Start Free Trial',
    popular: false,
    gradient: 'from-slate-600 to-slate-700',
  },
  {
    name: 'Growth',
    price: { monthly: 89, annual: 59 },
    description: 'For growing businesses ready to scale',
    features: [
      { text: 'Up to 25 team members', included: true },
      { text: '100GB storage', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Priority email support', included: true },
      { text: 'Custom domain', included: true },
      { text: 'Advanced integrations', included: true },
      { text: 'Priority support', included: false },
    ],
    cta: 'Get Started',
    popular: true,
    gradient: 'from-violet-600 to-pink-600',
  },
  {
    name: 'Enterprise',
    price: { monthly: 249, annual: 179 },
    description: 'For large organizations with advanced needs',
    features: [
      { text: 'Unlimited team members', included: true },
      { text: '1TB storage', included: true },
      { text: 'Enterprise analytics', included: true },
      { text: '24/7 dedicated support', included: true },
      { text: 'Custom domain', included: true },
      { text: 'All integrations', included: true },
      { text: 'SLA guarantee', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
    gradient: 'from-amber-600 to-orange-600',
  },
]

interface PricingSectionProps {
  variant?: 'agency' | 'corporate'
}

export function PricingSection({ variant = 'agency' }: PricingSectionProps) {
  const [annual, setAnnual] = useState(false)
  const isAgency = variant === 'agency'

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0a0a0f]' : 'bg-white')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionLabel dark={isAgency} className="mb-4 mx-auto">Pricing</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn('text-4xl lg:text-6xl font-black mb-4', isAgency ? 'text-white' : 'text-slate-900')}
          >
            Simple,{' '}
            <span className={isAgency ? 'gradient-text' : 'gradient-text-blue'}>Transparent</span>
            {' '}Pricing
          </motion.h2>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mt-8"
          >
            <span className={cn('text-sm font-medium', isAgency ? 'text-white/50' : 'text-slate-500')}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={cn(
                'relative w-14 h-7 rounded-full transition-colors duration-300',
                annual
                  ? isAgency ? 'bg-violet-600' : 'bg-blue-600'
                  : isAgency ? 'bg-white/10' : 'bg-slate-200'
              )}
            >
              <motion.div
                className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md"
                animate={{ x: annual ? 28 : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            </button>
            <span className={cn('text-sm font-medium', isAgency ? 'text-white/50' : 'text-slate-500')}>
              Annual
              <span className="ml-1.5 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 text-xs rounded-full border border-emerald-500/20">
                Save 33%
              </span>
            </span>
          </motion.div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'relative rounded-3xl p-7 transition-all duration-300',
                plan.popular
                  ? isAgency
                    ? 'bg-gradient-to-b from-violet-600/20 to-pink-600/10 border-2 border-violet-500/50 scale-105'
                    : 'bg-blue-600 border-2 border-blue-500 scale-105 text-white shadow-2xl shadow-blue-500/30'
                  : isAgency
                    ? 'bg-white/[0.03] border border-white/[0.07] hover:border-white/20'
                    : 'bg-slate-50 border border-slate-200 hover:border-slate-300 hover:bg-white hover:shadow-lg'
              )}
              whileHover={{ y: plan.popular ? -4 : -6 }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className={cn(
                  'absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold',
                  isAgency ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white' : 'bg-amber-400 text-amber-900'
                )}>
                  <RiStarFill className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              {/* Plan name */}
              <div className={cn(
                'text-sm font-bold uppercase tracking-widest mb-2',
                plan.popular && !isAgency ? 'text-blue-100' : isAgency ? 'text-white/50' : 'text-slate-400'
              )}>
                {plan.name}
              </div>

              {/* Price */}
              <div className="flex items-end gap-1 mb-2">
                <span className={cn(
                  'text-5xl font-black',
                  plan.popular && !isAgency ? 'text-white' : isAgency ? 'text-white' : 'text-slate-900'
                )}>
                  ${annual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className={cn(
                  'text-sm mb-2',
                  plan.popular && !isAgency ? 'text-blue-200' : isAgency ? 'text-white/40' : 'text-slate-400'
                )}>
                  /mo
                </span>
              </div>

              <p className={cn(
                'text-sm mb-7 leading-relaxed',
                plan.popular && !isAgency ? 'text-blue-100' : isAgency ? 'text-white/40' : 'text-slate-500'
              )}>
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    <span className={cn(
                      'w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs',
                      feature.included
                        ? plan.popular && !isAgency
                          ? 'bg-white/20 text-white'
                          : isAgency ? 'bg-violet-600/20 text-violet-400' : 'bg-blue-100 text-blue-600'
                        : isAgency ? 'bg-white/5 text-white/20' : 'bg-slate-100 text-slate-300'
                    )}>
                      {feature.included ? <RiCheckLine /> : <RiCloseLine />}
                    </span>
                    <span className={cn(
                      'text-sm',
                      feature.included
                        ? plan.popular && !isAgency ? 'text-white' : isAgency ? 'text-white/70' : 'text-slate-700'
                        : plan.popular && !isAgency ? 'text-blue-200/50' : isAgency ? 'text-white/20' : 'text-slate-300'
                    )}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? (isAgency ? 'gradient' : 'secondary') : (isAgency ? 'glass' : 'outline')}
                className={cn(
                  'w-full',
                  plan.popular && !isAgency && 'bg-white text-blue-700 hover:bg-blue-50 border-0'
                )}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
