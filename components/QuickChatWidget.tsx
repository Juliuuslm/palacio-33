'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, User, Bot, Phone, Mail, Calendar } from 'lucide-react'
import { trackChatInteraction, trackContactAttempt } from '@/lib/analytics'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  options?: ChatOption[]
}

interface ChatOption {
  id: string
  text: string
  response: string
  nextOptions?: ChatOption[]
}

const initialOptions: ChatOption[] = [
  {
    id: 'pricing',
    text: '💰 Quiero saber precios',
    response: 'Te entendemos perfectamente. Los precios varían según el tipo de evento, número de invitados y servicios adicionales. ¿Qué tipo de celebración tienes en mente?',
    nextOptions: [
      {
        id: 'wedding',
        text: '💍 Boda',
        response: 'Las bodas son nuestra especialidad. Para 150 invitados, el paquete básico inicia desde $120,000 MXN. ¿Te gustaría una cotización personalizada?'
      },
      {
        id: 'xv',
        text: '👑 XV Años',
        response: 'Los XV años son momentos mágicos. Para 120 invitados, nuestros paquetes inician desde $80,000 MXN. ¿Quieres que te contactemos?'
      },
      {
        id: 'corporate',
        text: '🏢 Evento Corporativo',
        response: 'Tenemos excelentes paquetes corporativos desde $100,000 MXN. Te podemos dar una cotización exacta si nos platicas más detalles.'
      }
    ]
  },
  {
    id: 'availability',
    text: '📅 Consultar disponibilidad',
    response: '¡Perfecto! Para revisar disponibilidad necesitamos saber la fecha tentativa de tu evento. ¿Ya tienes una fecha en mente o necesitas ayuda para elegir?',
    nextOptions: [
      {
        id: 'specific-date',
        text: '📆 Tengo fecha específica',
        response: 'Excelente. Te recomiendo llamarnos al (33) 3333-3333 o escribirnos por WhatsApp para revisar disponibilidad en tiempo real.'
      },
      {
        id: 'flexible-date',
        text: '🤔 Soy flexible con la fecha',
        response: 'Perfecto, eso nos da más opciones. Los fines de semana se reservan rápido, pero podemos encontrar la fecha ideal para ti. ¿Hablamos?'
      }
    ]
  },
  {
    id: 'services',
    text: '🎊 Qué servicios incluyen',
    response: 'Nuestros paquetes base incluyen: uso del espacio, mobiliario, iluminación, sonido básico, estacionamiento, seguridad y coordinación. ¿Te interesa algo específico?',
    nextOptions: [
      {
        id: 'catering',
        text: '🍽️ Catering',
        response: 'Trabajamos con chefs especializados para crear menús personalizados. Desde comida mexicana tradicional hasta fusión internacional.'
      },
      {
        id: 'photography',
        text: '📸 Fotografía',
        response: 'Tenemos una red de fotógrafos profesionales que conocen perfectamente nuestros espacios. Te podemos recomendar el ideal para tu estilo.'
      },
      {
        id: 'decoration',
        text: '🎨 Decoración',
        response: 'Permitimos decoración personalizada y también tenemos proveedores recomendados para crear ambientaciones de ensueño.'
      }
    ]
  },
  {
    id: 'visit',
    text: '🏛️ Agendar visita',
    response: '¡Nos encantaría conocerte! Las visitas son gratuitas y sin compromiso. ¿Prefieres que te contactemos por teléfono o WhatsApp para coordinar?',
    nextOptions: [
      {
        id: 'call-me',
        text: '📞 Llámenme',
        response: 'Perfecto. Llámanos al (33) 3333-3333 en horario de 9 AM a 8 PM o déjanos tu número y nosotros te contactamos.'
      },
      {
        id: 'whatsapp-me',
        text: '💬 WhatsApp',
        response: 'Excelente elección. Nuestro WhatsApp está disponible 24/7. Te dejo el enlace para que nos escribas directamente.'
      }
    ]
  }
]

const botResponses = [
  "¡Hola! 😊 Soy tu asistente virtual de Palacio 33. Estoy aquí para ayudarte con cualquier duda sobre tu evento soñado.",
  "¿En qué puedo ayudarte hoy?",
  "Estoy aquí para hacer que planear tu evento sea súper fácil. ¿Qué necesitas saber?"
]

export default function QuickChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [hasUnreadMessage, setHasUnreadMessage] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Mostrar notificación después de 30 segundos si no se ha abierto el chat
    const timer = setTimeout(() => {
      if (!isOpen && messages.length === 0) {
        setHasUnreadMessage(true)
      }
    }, 30000)

    return () => clearTimeout(timer)
  }, [isOpen, messages])

  const openChat = () => {
    setIsOpen(true)
    setHasUnreadMessage(false)

    // Track chat opening
    trackChatInteraction('chat_opened')

    if (messages.length === 0) {
      // Mensaje inicial del bot
      setTimeout(() => {
        addBotMessage(
          botResponses[0],
          initialOptions
        )
      }, 500)
    }
  }

  const closeChat = () => {
    setIsOpen(false)

    // Track chat closing
    trackChatInteraction('chat_closed')
  }

  const addBotMessage = (text: string, options?: ChatOption[]) => {
    setIsTyping(true)

    setTimeout(() => {
      const newMessage: Message = {
        id: Date.now().toString(),
        text,
        isUser: false,
        timestamp: new Date(),
        options
      }

      setMessages(prev => [...prev, newMessage])
      setIsTyping(false)

      if (!isOpen) {
        setHasUnreadMessage(true)
      }
    }, 1000)
  }

  const handleOptionClick = (option: ChatOption) => {
    // Track chat option selection
    trackChatInteraction('option_selected', option.text)

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      text: option.text,
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])

    // Agregar respuesta del bot
    setTimeout(() => {
      addBotMessage(option.response, option.nextOptions)
    }, 800)
  }

  const handleContactAction = (type: 'phone' | 'email' | 'whatsapp') => {
    // Track contact attempt
    trackContactAttempt(type)

    let message = ''
    let action = () => {}

    switch (type) {
      case 'phone':
        message = 'Te dirijo a nuestro teléfono para una conversación directa 📞'
        action = () => window.open('tel:+523333333333', '_self')
        break
      case 'email':
        message = 'Te abro el email para que nos escribas 📧'
        action = () => window.open('mailto:hola@palacio33.com', '_self')
        break
      case 'whatsapp':
        message = 'Te llevo directo a WhatsApp 💬'
        action = () => window.open('https://wa.me/5233XXXXXXXX', '_blank')
        break
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])

    setTimeout(() => {
      action()
      addBotMessage(
        '¡Perfecto! Ya tienes nuestro contacto. Si necesitas algo más, estaré aquí esperándote. 😊'
      )
    }, 1000)
  }

  return (
    <>
      {/* Chat Widget Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={openChat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative bg-primary-400 hover:bg-primary-500 text-white p-4 rounded-full shadow-2xl transition-all duration-300"
        >
          <MessageCircle size={28} />

          {/* Notification Badge */}
          <AnimatePresence>
            {hasUnreadMessage && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
              >
                1
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse Animation */}
          <div className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-20"></div>
        </motion.button>
      </div>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-white rounded-lg shadow-2xl border border-gray-200 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary-400 text-white p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Asistente Virtual</h3>
                  <p className="text-xs text-white/80">Palacio 33</p>
                </div>
              </div>

              <button
                onClick={closeChat}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.isUser
                          ? 'bg-primary-400 text-white rounded-br-none'
                          : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      <div className={`flex items-start space-x-2 ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        {!message.isUser && (
                          <div className="w-6 h-6 bg-primary-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <Bot size={14} className="text-white" />
                          </div>
                        )}
                        {message.isUser && (
                          <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <User size={14} className="text-white" />
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-sm leading-relaxed">{message.text}</p>

                          {/* Options */}
                          {message.options && (
                            <div className="mt-3 space-y-2">
                              {message.options.map((option) => (
                                <button
                                  key={option.id}
                                  onClick={() => handleOptionClick(option)}
                                  className="block w-full text-left p-2 bg-gray-100 hover:bg-gray-200 rounded text-xs text-gray-700 transition-colors"
                                >
                                  {option.text}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 p-3 rounded-lg rounded-bl-none">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-primary-400 rounded-full flex items-center justify-center">
                          <Bot size={14} className="text-white" />
                        </div>
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
              <div className="flex space-x-2">
                <button
                  onClick={() => handleContactAction('phone')}
                  className="flex-1 flex items-center justify-center space-x-2 p-2 bg-green-500 hover:bg-green-600 text-white rounded text-sm transition-colors"
                >
                  <Phone size={16} />
                  <span>Llamar</span>
                </button>

                <button
                  onClick={() => handleContactAction('whatsapp')}
                  className="flex-1 flex items-center justify-center space-x-2 p-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </button>

                <button
                  onClick={() => handleContactAction('email')}
                  className="flex-1 flex items-center justify-center space-x-2 p-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm transition-colors"
                >
                  <Mail size={16} />
                  <span>Email</span>
                </button>
              </div>

              <div className="text-center mt-2">
                <a
                  href="/contacto"
                  onClick={closeChat}
                  className="text-primary-400 hover:text-primary-500 text-sm underline"
                >
                  Formulario completo
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}