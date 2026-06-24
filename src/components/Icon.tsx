import {
  BellRing,
  Bus,
  Clapperboard,
  Coffee,
  Coins,
  CreditCard,
  Flame,
  Footprints,
  Gamepad2,
  HelpCircle,
  Home,
  Landmark,
  LineChart,
  Medal,
  Music,
  Network,
  NotebookPen,
  PiggyBank,
  Repeat,
  ScanLine,
  ScissorsLineDashed,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'

// Explicit registry so only the icons we actually use are bundled.
const REGISTRY: Record<string, LucideIcon> = {
  BellRing,
  Bus,
  Clapperboard,
  Coffee,
  Coins,
  CreditCard,
  Flame,
  Footprints,
  Gamepad2,
  Home,
  Landmark,
  LineChart,
  Medal,
  Music,
  Network,
  NotebookPen,
  PiggyBank,
  Repeat,
  ScanLine,
  ScissorsLineDashed,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
}

interface IconProps extends LucideProps {
  name: string
}

// Maps a string name (stored in mock data) to a lucide-react icon component.
// Falls back to a neutral icon when a name is unknown.
export function Icon({ name, ...props }: IconProps) {
  const Cmp = REGISTRY[name] ?? HelpCircle
  return <Cmp {...props} />
}
