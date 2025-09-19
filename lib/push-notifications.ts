'use client'

import { event } from './analytics'

// Push notification configuration
const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || ''

// Check if browser supports notifications
export const isNotificationSupported = (): boolean => {
  return typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator
}

// Request notification permission
export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (!isNotificationSupported()) {
    return 'denied'
  }

  try {
    const permission = await Notification.requestPermission()

    // Track permission result
    event({
      action: 'notification_permission',
      category: 'engagement',
      label: permission,
    })

    return permission
  } catch (error) {
    console.error('Error requesting notification permission:', error)
    return 'denied'
  }
}

// Subscribe to push notifications
export const subscribeToPushNotifications = async (): Promise<PushSubscription | null> => {
  if (!isNotificationSupported()) {
    return null
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js')

    // Wait for service worker to be ready
    await navigator.serviceWorker.ready

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: VAPID_PUBLIC_KEY ? urlBase64ToUint8Array(VAPID_PUBLIC_KEY) : undefined
    })

    // Send subscription to your backend
    await sendSubscriptionToBackend(subscription)

    // Track subscription
    event({
      action: 'push_subscription',
      category: 'engagement',
      label: 'subscribed',
    })

    return subscription
  } catch (error) {
    console.error('Error subscribing to push notifications:', error)
    return null
  }
}

// Convert VAPID key
const urlBase64ToUint8Array = (base64String: string): BufferSource => {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray.buffer
}

// Send subscription to backend (mock implementation)
const sendSubscriptionToBackend = async (subscription: PushSubscription): Promise<void> => {
  // In a real implementation, you would send this to your backend
  try {
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(subscription),
    })

    if (!response.ok) {
      throw new Error('Failed to send subscription to backend')
    }
  } catch (error) {
    // For now, just store in localStorage as fallback
    localStorage.setItem('push_subscription', JSON.stringify(subscription))
    console.log('Subscription stored locally:', subscription)
  }
}

// Show local notification
export const showLocalNotification = (title: string, options: NotificationOptions = {}): void => {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return
  }

  const defaultOptions: NotificationOptions = {
    icon: '/icon-192x192.png',
    badge: '/icon-96x96.png',
    tag: 'palacio33-notification',
    ...options
  }

  new Notification(title, defaultOptions)

  // Track notification shown
  event({
    action: 'notification_shown',
    category: 'engagement',
    label: title,
  })
}

// Notification templates for venue business
export const NotificationTemplates = {
  welcomeBack: () => showLocalNotification(
    '¡Bienvenido de vuelta! 🎉',
    {
      body: '¿Ya tienes fecha para tu evento? Te ayudamos a planificarlo',
      data: { type: 'welcome_back' }
    }
  ),

  abandonedCalculator: () => showLocalNotification(
    'Tu cotización te está esperando 💰',
    {
      body: 'Termina de calcular el presupuesto de tu evento soñado',
      data: { type: 'abandoned_calculator' }
    }
  ),

  seasonalPromotion: (eventType: string) => showLocalNotification(
    `Oferta especial para ${eventType} 🎊`,
    {
      body: 'Consulta nuestras promociones de temporada',
      data: { type: 'seasonal_promotion', event_type: eventType }
    }
  ),

  reminderToContact: () => showLocalNotification(
    '¿Tienes dudas sobre tu evento? 🤔',
    {
      body: 'Nuestro equipo está listo para ayudarte por WhatsApp',
      data: { type: 'contact_reminder' }
    }
  )
}

// Schedule notifications based on user behavior
export const scheduleNotifications = () => {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return
  }

  // Welcome back notification (24 hours after first visit)
  const lastVisit = localStorage.getItem('last_visit')
  if (lastVisit) {
    const daysSinceLastVisit = (Date.now() - parseInt(lastVisit)) / (1000 * 60 * 60 * 24)
    if (daysSinceLastVisit >= 1) {
      setTimeout(() => {
        NotificationTemplates.welcomeBack()
      }, 5000) // 5 seconds after page load
    }
  }

  // Abandoned calculator notification
  const hasUsedCalculator = localStorage.getItem('used_calculator')
  const lastCalculatorUse = localStorage.getItem('last_calculator_use')

  if (hasUsedCalculator && lastCalculatorUse) {
    const hoursSinceCalculator = (Date.now() - parseInt(lastCalculatorUse)) / (1000 * 60 * 60)
    if (hoursSinceCalculator >= 2 && hoursSinceCalculator <= 24) {
      setTimeout(() => {
        NotificationTemplates.abandonedCalculator()
      }, 30000) // 30 seconds after page load
    }
  }
}

// Track user activity for notification targeting
export const trackUserActivity = (activityType: string, data?: any) => {
  localStorage.setItem('last_visit', Date.now().toString())

  if (activityType === 'calculator_used') {
    localStorage.setItem('used_calculator', 'true')
    localStorage.setItem('last_calculator_use', Date.now().toString())
  }

  // Track in analytics
  event({
    action: 'user_activity',
    category: 'engagement',
    label: activityType,
  })
}

// Initialize push notifications
export const initializePushNotifications = async () => {
  if (!isNotificationSupported()) {
    console.log('Push notifications not supported')
    return
  }

  // Check current permission
  if (Notification.permission === 'granted') {
    // User already granted permission, we can schedule notifications
    scheduleNotifications()
  } else if (Notification.permission === 'default') {
    // We can ask for permission later based on user engagement
    console.log('Notification permission not yet requested')
  }

  // Track current permission status
  event({
    action: 'notification_status',
    category: 'engagement',
    label: Notification.permission,
  })
}