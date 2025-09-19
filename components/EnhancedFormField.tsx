'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react'
import { useState, forwardRef } from 'react'

interface EnhancedFormFieldProps {
  label: string
  name: string
  type?: string
  placeholder?: string
  value?: string
  error?: string
  isValid?: boolean
  isRequired?: boolean
  children?: React.ReactNode
  className?: string
}

const EnhancedFormField = forwardRef<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  EnhancedFormFieldProps & React.InputHTMLAttributes<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
>(({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  error,
  isValid,
  isRequired,
  children,
  className = '',
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const hasValue = value && value.length > 0

  const inputType = type === 'password' && showPassword ? 'text' : type

  const getFieldBorderColor = () => {
    if (error) return 'border-red-400 ring-red-400/20'
    if (isValid && hasValue) return 'border-green-400 ring-green-400/20'
    if (isFocused) return 'border-primary-400 ring-primary-400/20'
    return 'border-gray-600 hover:border-gray-500'
  }

  const getFieldIcon = () => {
    if (error) return <AlertCircle className="w-5 h-5 text-red-400" />
    if (isValid && hasValue) return <CheckCircle className="w-5 h-5 text-green-400" />
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      {/* Label */}
      <motion.label
        htmlFor={name}
        className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
          error ? 'text-red-400' :
          isValid && hasValue ? 'text-green-400' :
          isFocused ? 'text-primary-400' : 'text-gray-300'
        }`}
        animate={{
          color: error ? '#f87171' :
                 isValid && hasValue ? '#4ade80' :
                 isFocused ? '#60a5fa' : '#d1d5db'
        }}
      >
        {label}
        {isRequired && <span className="text-red-400 ml-1">*</span>}
      </motion.label>

      {/* Input Container */}
      <div className="relative">
        {/* Main Input/Select/Textarea */}
        {children ? (
          <div
            className={`
              block w-full px-4 py-3 pr-12 bg-dark-800 rounded-lg border transition-all duration-200
              focus:outline-none focus:ring-2 text-white placeholder-gray-400
              ${getFieldBorderColor()} ${className}
            `}
          >
            {children}
          </div>
        ) : type === 'textarea' ? (
          <textarea
            ref={ref as React.RefObject<HTMLTextAreaElement>}
            id={name}
            name={name}
            placeholder={placeholder}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`
              block w-full px-4 py-3 pr-12 bg-dark-800 rounded-lg border transition-all duration-200
              focus:outline-none focus:ring-2 text-white placeholder-gray-400 resize-none
              ${getFieldBorderColor()} ${className}
            `}
            rows={4}
            data-track="high-value"
            data-action={`textarea_${name}`}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.RefObject<HTMLInputElement>}
            type={inputType}
            id={name}
            name={name}
            placeholder={placeholder}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`
              block w-full px-4 py-3 pr-12 bg-dark-800 rounded-lg border transition-all duration-200
              focus:outline-none focus:ring-2 text-white placeholder-gray-400
              ${getFieldBorderColor()} ${className}
            `}
            data-track="high-value"
            data-action={`input_${name}`}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}

        {/* Right Icons */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          {type === 'password' && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-gray-300 transition-colors pointer-events-auto"
            >
              {showPassword ?
                <EyeOff className="w-5 h-5" /> :
                <Eye className="w-5 h-5" />
              }
            </button>
          )}
          {type !== 'password' && getFieldIcon()}
        </div>

        {/* Field Animation Overlay */}
        <AnimatePresence>
          {isFocused && !error && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0 rounded-lg bg-primary-400 pointer-events-none"
              transition={{ duration: 0.2 }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-2"
          >
            <div className="flex items-center gap-2 text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {isValid && hasValue && !error && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-2"
          >
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>Perfecto ✨</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
})

EnhancedFormField.displayName = 'EnhancedFormField'

export default EnhancedFormField