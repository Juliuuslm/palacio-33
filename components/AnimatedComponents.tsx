'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

// Fade In Animation
interface FadeInProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  duration?: number
}

export const FadeIn = ({
  children,
  delay = 0,
  direction = 'up',
  duration = 0.6,
  className = "",
  ...props
}: FadeInProps) => {
  const directions = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { y: 0, x: 20 },
    right: { y: 0, x: -20 }
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...directions[direction]
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0
      }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Stagger Children Animation
interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  staggerDelay?: number
}

export const StaggerContainer = ({
  children,
  staggerDelay = 0.1,
  className = "",
  ...props
}: StaggerContainerProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Stagger Item Animation
interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: ReactNode
}

export const StaggerItem = ({
  children,
  className = "",
  ...props
}: StaggerItemProps) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }
        }
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Scale In Animation
interface ScaleInProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  delay?: number
  duration?: number
}

export const ScaleIn = ({
  children,
  delay = 0,
  duration = 0.5,
  className = "",
  ...props
}: ScaleInProps) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration,
        delay,
        ease: "easeOut"
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Slide In Animation
interface SlideInProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  direction?: 'left' | 'right'
  delay?: number
}

export const SlideIn = ({
  children,
  direction = 'left',
  delay = 0,
  className = "",
  ...props
}: SlideInProps) => {
  return (
    <motion.div
      initial={{
        x: direction === 'left' ? -100 : 100,
        opacity: 0
      }}
      whileInView={{
        x: 0,
        opacity: 1
      }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Floating Animation
interface FloatingProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  intensity?: number
}

export const Floating = ({
  children,
  intensity = 10,
  className = "",
  ...props
}: FloatingProps) => {
  return (
    <motion.div
      animate={{
        y: [-intensity, intensity],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Page Transition
interface PageTransitionProps extends HTMLMotionProps<"div"> {
  children: ReactNode
}

export const PageTransition = ({
  children,
  className = "",
  ...props
}: PageTransitionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        duration: 0.5,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Hover Lift Animation
interface HoverLiftProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  lift?: number
}

export const HoverLift = ({
  children,
  lift = 8,
  className = "",
  ...props
}: HoverLiftProps) => {
  return (
    <motion.div
      whileHover={{
        y: -lift,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={{
        scale: 0.98,
        transition: { duration: 0.1 }
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Shimmer Loading Animation
interface ShimmerProps extends HTMLMotionProps<"div"> {
  width?: string
  height?: string
  className?: string
}

export const Shimmer = ({
  width = "100%",
  height = "20px",
  className = "",
  ...props
}: ShimmerProps) => {
  return (
    <motion.div
      className={`bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded ${className}`}
      style={{ width, height }}
      animate={{
        backgroundPosition: ["200% 0", "-200% 0"],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "linear"
      }}
      {...props}
    />
  )
}

// Pulse Loading Animation
interface PulseProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  color?: string
}

export const Pulse = ({
  children,
  color = "bg-primary-400",
  className = "",
  ...props
}: PulseProps) => {
  return (
    <motion.div
      className={`${color} ${className}`}
      animate={{
        scale: [1, 1.05, 1],
        opacity: [1, 0.8, 1]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Button Loading State
interface LoadingButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode
  isLoading?: boolean
  loadingText?: string
}

export const LoadingButton = ({
  children,
  isLoading = false,
  loadingText = "Cargando...",
  className = "",
  disabled,
  ...props
}: LoadingButtonProps) => {
  return (
    <motion.button
      whileHover={!isLoading && !disabled ? { scale: 1.02 } : {}}
      whileTap={!isLoading && !disabled ? { scale: 0.98 } : {}}
      className={`relative overflow-hidden ${className}`}
      disabled={isLoading || disabled}
      {...props}
    >
      <motion.span
        animate={{
          opacity: isLoading ? 0 : 1,
          y: isLoading ? -20 : 0
        }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>

      {isLoading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="flex items-center space-x-2">
            <motion.div
              className="w-2 h-2 bg-current rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
            />
            <motion.div
              className="w-2 h-2 bg-current rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="w-2 h-2 bg-current rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
            />
            <span className="ml-2 text-sm">{loadingText}</span>
          </div>
        </motion.div>
      )}
    </motion.button>
  )
}

// Magnetic Button Effect
interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode
  strength?: number
}

export const MagneticButton = ({
  children,
  strength = 20,
  className = "",
  ...props
}: MagneticButtonProps) => {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={{
        scale: 0.95,
        transition: { duration: 0.1 }
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  )
}