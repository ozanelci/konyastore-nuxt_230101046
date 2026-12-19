<script setup lang="ts">
import {
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Eye, EyeOff, Facebook, Filter, Headphones, HandCoins,
  Heart, Info, Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Minus, Phone, Plus, RefreshCw, Search, ShieldCheck, ShoppingCart,
  Star, Store, Trash2, Leaf, Gem, Award, Goal, Volleyball, Dribbble, Truck, Twitter, User, X, AlertTriangle, CreditCard, Package, Pencil, LogOut,
} from 'lucide-vue-next'

// Projede kullanılan ikonlar tek yerden; tüm ikon kütüphanesi pakete girmesin diye açıkça listelenir
const ICONS = {
  check: Check, 'check-circle': CheckCircle2, 'chevron-down': ChevronDown, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  'chevron-up': ChevronUp, eye: Eye, 'eye-off': EyeOff, facebook: Facebook, filter: Filter, headphones: Headphones, coins: HandCoins,
  heart: Heart, info: Info, instagram: Instagram, linkedin: Linkedin, mail: Mail, pin: MapPin, menu: Menu, chat: MessageCircle, minus: Minus, phone: Phone,
  plus: Plus, refresh: RefreshCw, search: Search, shield: ShieldCheck, cart: ShoppingCart, star: Star, store: Store, leaf: Leaf, gem: Gem, award: Award, goal: Goal, volleyball: Volleyball, dribbble: Dribbble, trash: Trash2,
  truck: Truck, twitter: Twitter, user: User, x: X, alert: AlertTriangle, card: CreditCard, package: Package, edit: Pencil, logout: LogOut,
} as const

export type IconName = keyof typeof ICONS

const props = withDefaults(defineProps<{ name: IconName; size?: number; strokeWidth?: number; filled?: boolean }>(), {
  size: 16,
  strokeWidth: 1.5,
  filled: false,
})
</script>

<template>
  <component
    :is="ICONS[props.name]"
    :size="props.size"
    :stroke-width="props.strokeWidth"
    :fill="props.filled ? 'currentColor' : 'none'"
    aria-hidden="true"
  />
</template>
