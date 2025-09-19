'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ContactSchema, ContactFormValues } from '@/lib/validations'
import { saveContactSubmission, exportContactSubmissions } from '@/lib/localStorage'
import { LoadingButton, HoverLift } from './AnimatedComponents'
import { motion, AnimatePresence } from 'framer-motion'
import { trackFormSubmission, getAdvancedTracker } from '@/lib/analytics'
import { upsertLead, convertAnonymousInteractions, setCurrentSessionEmail } from '@/lib/crm'
import EnhancedFormField from './EnhancedFormField'

const eventTypes = [
  'Boda',
  'XV Años',
  'Graduación',
  'Aniversario',
  'Bautizo',
  'Evento Corporativo',
  'Reunión Familiar',
  'Otro'
]

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [formProgress, setFormProgress] = useState(0)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema)
  })

  const watchedFields = watch()

  // Calculate form progress
  useEffect(() => {
    const requiredFields = ['nombre', 'email', 'tipoEvento']
    const optionalFields = ['tel', 'fecha', 'invitados', 'mensaje']

    const filledRequired = requiredFields.filter(field =>
      watchedFields[field as keyof ContactFormValues]
    ).length
    const filledOptional = optionalFields.filter(field =>
      watchedFields[field as keyof ContactFormValues]
    ).length

    const progress = ((filledRequired / requiredFields.length) * 60) +
                    ((filledOptional / optionalFields.length) * 40)

    setFormProgress(Math.round(progress))
  }, [watchedFields])

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true)

    try {
      // Simular delay de envío
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Guardar en localStorage
      saveContactSubmission(data)

      // Create or update lead in CRM
      const lead = upsertLead({
        email: data.email,
        name: data.nombre,
        phone: data.tel,
        eventType: data.tipoEvento,
        guestCount: data.invitados ? parseInt(data.invitados) : undefined,
        source: 'contact_form'
      })

      // Set current session email for further tracking
      setCurrentSessionEmail(data.email)

      // Convert any anonymous interactions to this lead
      convertAnonymousInteractions(data.email)

      // Track form submission for analytics
      trackFormSubmission('contact_form', {
        event_type: data.tipoEvento,
        guest_count: data.invitados,
        has_phone: !!data.tel,
        has_date: !!data.fecha,
        has_message: !!data.mensaje,
        lead_score: lead.score,
        lead_status: lead.status
      })

      // Track Meta Pixel conversion
      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'Lead', {
          content_name: 'Contact Form',
          content_category: 'Event Inquiry',
          value: 1,
          currency: 'MXN'
        })
      }

      // Mostrar mensaje de éxito
      setSubmitSuccess(true)

      // Limpiar formulario
      reset()

      // Ocultar mensaje después de 5 segundos
      setTimeout(() => {
        setSubmitSuccess(false)
      }, 5000)

    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleExport = () => {
    exportContactSubmissions()
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success Message */}
      <AnimatePresence>
        {submitSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="mb-8 p-6 bg-green-500/20 border border-green-500/40 rounded-lg text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-3xl mb-2"
            >
              ✅
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl font-semibold text-green-400 mb-2"
            >
              ¡Tu mensaje llegó a nuestro corazón!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-green-300"
            >
              Gracias por confiar en nosotros para tu celebración especial. Te contactaremos muy pronto para empezar a hacer realidad tu sueño.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-white">
            Progreso del formulario
          </span>
          <span className="text-sm text-primary-400 font-semibold">
            {formProgress}% completado
          </span>
        </div>
        <div className="w-full bg-dark-800 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-400 to-primary-300 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${formProgress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        {formProgress >= 60 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-green-400 mt-2 font-medium"
          >
            ¡Excelente! Ya puedes enviar tu solicitud 🎉
          </motion.p>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">

          {/* Nombre */}
          <EnhancedFormField
            {...register('nombre')}
            label="¿Cómo te gusta que te digamos?"
            name="nombre"
            type="text"
            placeholder="Tu nombre completo"
            value={watchedFields.nombre}
            error={errors.nombre?.message}
            isValid={!errors.nombre && !!watchedFields.nombre}
            isRequired={true}
          />

          {/* Email */}
          <EnhancedFormField
            {...register('email')}
            label="¿Dónde te mandamos tu cotización en 2 horas?"
            name="email"
            type="email"
            placeholder="tu@email.com"
            value={watchedFields.email}
            error={errors.email?.message}
            isValid={!errors.email && !!watchedFields.email}
            isRequired={true}
          />

          {/* Teléfono */}
          <EnhancedFormField
            {...register('tel')}
            label="¿Tu número para una llamada rápida?"
            name="tel"
            type="tel"
            placeholder="(33) 1234-5678"
            value={watchedFields.tel}
            error={errors.tel?.message}
            isValid={!errors.tel && !!watchedFields.tel}
          />

          {/* Tipo de Evento */}
          <EnhancedFormField
            {...register('tipoEvento')}
            label="¿Cuál es tu celebración soñada?"
            name="tipoEvento"
            value={watchedFields.tipoEvento}
            error={errors.tipoEvento?.message}
            isValid={!errors.tipoEvento && !!watchedFields.tipoEvento}
            isRequired={true}
          >
            <select
              {...register('tipoEvento')}
              id="tipoEvento"
              className="w-full bg-transparent text-white focus:outline-none"
            >
              <option value="" className="bg-dark-800">Selecciona un tipo de evento</option>
              {eventTypes.map((type) => (
                <option key={type} value={type} className="bg-dark-800">
                  {type}
                </option>
              ))}
            </select>
          </EnhancedFormField>

          {/* Fecha */}
          <EnhancedFormField
            {...register('fecha')}
            label="¿Cuándo será el gran día?"
            name="fecha"
            type="date"
            value={watchedFields.fecha}
            error={errors.fecha?.message}
            isValid={!errors.fecha && !!watchedFields.fecha}
          />

          {/* Número de Invitados */}
          <EnhancedFormField
            {...register('invitados')}
            label="¿Cuántos seres queridos celebrarán contigo?"
            name="invitados"
            type="number"
            placeholder="Ej. 150"
            min="1"
            value={watchedFields.invitados}
            error={errors.invitados?.message}
            isValid={!errors.invitados && !!watchedFields.invitados}
          />
        </div>

        {/* Mensaje */}
        <EnhancedFormField
          {...register('mensaje')}
          label="Cuéntanos tu sueño"
          name="mensaje"
          type="textarea"
          placeholder="Aquí puedes contarnos todo: cómo imaginas tu celebración, qué presupuesto tienes en mente, ideas especiales que te emocionan, o cualquier pregunta que te quite el sueño..."
          value={watchedFields.mensaje}
          error={errors.mensaje?.message}
          isValid={!errors.mensaje && !!watchedFields.mensaje}
        />

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <LoadingButton
            type="submit"
            isLoading={isSubmitting}
            loadingText="Enviando tu solicitud..."
            className={`btn-primary flex-1 ${formProgress < 60 ? 'opacity-60 cursor-not-allowed' : ''}`}
            disabled={formProgress < 60}
          >
            {formProgress < 60 ? 'Completa los campos requeridos' : 'Recibir Mi Cotización en 2 Horas'}
          </LoadingButton>

          <HoverLift>
            <button
              type="button"
              onClick={handleExport}
              className="btn-secondary sm:w-auto"
            >
              Exportar JSON
            </button>
          </HoverLift>
        </div>

        {/* Privacy Notice */}
        <div className="text-center">
          <p className="text-gray-400 text-sm leading-relaxed">
            Al enviar este formulario, aceptas que Palacio 33 puede contactarte para
            proporcionarte información sobre nuestros servicios. Consulta nuestro{' '}
            <a href="/aviso-privacidad" className="text-primary-400 hover:text-primary-300 underline">
              Aviso de Privacidad
            </a>
            {' '}para más detalles.
          </p>
        </div>
      </form>
    </div>
  )
}