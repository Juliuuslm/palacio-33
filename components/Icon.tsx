import {
  Phone,
  MessageCircle,
  Mail,
  Car,
  MapPin,
  Star,
  Sparkles,
  Heart,
  Shield,
  Hotel,
  Accessibility,
  Bus,
  Crown,
  Users,
  Calendar,
  Clock,
  CheckCircle,
  Utensils,
  Sofa,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Camera,
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  Menu,
  Plus,
  Minus,
  Info,
  AlertCircle,
  Gift,
  Award,
  Target,
  TrendingUp,
  BarChart3,
  MessageSquare,
  RefreshCw,
  Zap
} from 'lucide-react'

export type IconName =
  | 'phone'
  | 'message'
  | 'mail'
  | 'car'
  | 'map-pin'
  | 'star'
  | 'sparkles'
  | 'heart'
  | 'shield'
  | 'hotel'
  | 'accessibility'
  | 'bus'
  | 'crown'
  | 'users'
  | 'calendar'
  | 'clock'
  | 'check'
  | 'utensils'
  | 'sofa'
  | 'arrow-right'
  | 'chevron-right'
  | 'external-link'
  | 'camera'
  | 'play'
  | 'pause'
  | 'volume-on'
  | 'volume-off'
  | 'close'
  | 'menu'
  | 'plus'
  | 'minus'
  | 'info'
  | 'alert'
  | 'gift'
  | 'award'
  | 'target'
  | 'trending-up'
  | 'bar-chart'
  | 'message-square'
  | 'refresh'
  | 'zap'

const iconMap = {
  'phone': Phone,
  'message': MessageCircle,
  'mail': Mail,
  'car': Car,
  'map-pin': MapPin,
  'star': Star,
  'sparkles': Sparkles,
  'heart': Heart,
  'shield': Shield,
  'hotel': Hotel,
  'accessibility': Accessibility,
  'bus': Bus,
  'crown': Crown,
  'users': Users,
  'calendar': Calendar,
  'clock': Clock,
  'check': CheckCircle,
  'utensils': Utensils,
  'sofa': Sofa,
  'arrow-right': ArrowRight,
  'chevron-right': ChevronRight,
  'external-link': ExternalLink,
  'camera': Camera,
  'play': Play,
  'pause': Pause,
  'volume-on': Volume2,
  'volume-off': VolumeX,
  'close': X,
  'menu': Menu,
  'plus': Plus,
  'minus': Minus,
  'info': Info,
  'alert': AlertCircle,
  'gift': Gift,
  'award': Award,
  'target': Target,
  'trending-up': TrendingUp,
  'bar-chart': BarChart3,
  'message-square': MessageSquare,
  'refresh': RefreshCw,
  'zap': Zap
}

interface IconProps {
  name: IconName
  size?: number | string
  className?: string
  color?: string
}

export default function Icon({ name, size = 20, className = "", color }: IconProps) {
  const IconComponent = iconMap[name]

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`)
    return null
  }

  return (
    <IconComponent
      size={size}
      className={className}
      color={color}
    />
  )
}

// Componente para migración gradual - mantiene el emoji como fallback
interface IconWithFallbackProps extends IconProps {
  emoji?: string
}

export function IconWithFallback({ name, emoji, size = 20, className = "", color }: IconWithFallbackProps) {
  const IconComponent = iconMap[name]

  if (!IconComponent && emoji) {
    return (
      <span
        className={`inline-block ${className}`}
        style={{ fontSize: typeof size === 'number' ? `${size}px` : size }}
      >
        {emoji}
      </span>
    )
  }

  return <Icon name={name} size={size} className={className} color={color} />
}