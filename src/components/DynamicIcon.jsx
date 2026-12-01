import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  FileCode2,
  FileSearch,
  Globe,
  GraduationCap,
  Headphones,
  MessageSquare,
  MonitorCheck,
  Receipt,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Workflow,
} from 'lucide-react';

const ICON_MAP = {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  FileCode2,
  FileSearch,
  Globe,
  GraduationCap,
  Headphones,
  MessageSquare,
  MonitorCheck,
  Receipt,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Workflow,
};

export default function DynamicIcon({ name, className = 'h-5 w-5' }) {
  const IconComponent = ICON_MAP[name] || Briefcase;
  return <IconComponent className={className} aria-hidden="true" />;
}
