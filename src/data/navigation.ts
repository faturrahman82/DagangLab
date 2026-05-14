import {
  BarChart3,
  BookOpen,
  Bot,
  CircleHelp,
  Gauge,
  History,
  Library,
  Medal,
  Settings,
  Trophy,
  User,
} from "lucide-react";

export const appNavigation = [
  { href: "/dashboard", icon: Gauge, label: "Beranda" },
  { href: "/scenarios", icon: Library, label: "Skenario" },
  { href: "/simulations/new", icon: Trophy, label: "Simulasi Baru" },
  { href: "/mentor", icon: Bot, label: "Mentor AI" },
  { href: "/analytics", icon: BarChart3, label: "Analitik" },
  { href: "/history", icon: History, label: "Riwayat" },
  { href: "/leaderboard", icon: Medal, label: "Leaderboard" },
  { href: "/achievements", icon: Trophy, label: "Pencapaian" },
  { href: "/learning", icon: BookOpen, label: "Materi" },
  { href: "/profile", icon: User, label: "Profil" },
  { href: "/settings", icon: Settings, label: "Pengaturan" },
  { href: "/help", icon: CircleHelp, label: "Bantuan" },
];
