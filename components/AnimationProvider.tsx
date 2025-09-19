'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen from './LoadingScreen'

interface AnimationContextType {
  isLoading: boolean
  setLoading: (loading: boolean) => void
}

const AnimationContext = createContext<AnimationContextType>({
  isLoading: false,
  setLoading: () => {},
})

export const useAnimation = () => useContext(AnimationContext)

export default function AnimationProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Auto-hide loading after 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  const setLoading = (loading: boolean) => {
    setIsLoading(loading)
  }

  return (
    <AnimationContext.Provider value={{ isLoading, setLoading }}>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen
            key="loading"
            isLoading={isLoading}
            onComplete={handleLoadingComplete}
          />
        ) : (
          <div key="content">
            {children}
          </div>
        )}
      </AnimatePresence>
    </AnimationContext.Provider>
  )
}