import {
  Sun, Moon, Star, ArrowLeft, Search, X,
  ChevronUp, ChevronDown, ChevronsUpDown,
  ChevronLeft, ChevronRight,
  type LucideProps,
} from 'lucide-react';

const ICONS = {
  sun: Sun,
  moon: Moon,
  star: Star,
  'arrow-left': ArrowLeft,
  search: Search,
  x: X,
  'chevron-up': ChevronUp,
  'chevron-down': ChevronDown,
  'chevrons-up-down': ChevronsUpDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps extends Omit<LucideProps, 'ref'> {
  iconName: IconName;
}

export default function Icon({ iconName, ...props }: IconProps) {
  const Comp = ICONS[iconName];
  return <Comp {...props} />;
}
