import { Link, useLocation } from "wouter";
import { Sparkles, LayoutDashboard, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function Navigation() {
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();

  if (location === "/") return null; // Don't show nav on onboarding

  const navItems = [
    { href: "/dashboard", label: "Readings", icon: LayoutDashboard },
    { href: "/chat", label: "Oracle Chat", icon: MessageCircle },
  ];

  const handleReset = () => {
    // Set a flag so Onboarding knows we explicitly want to be there
    sessionStorage.setItem("astralis_explicit_reset", "true");
    setLocation("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-6 py-4 flex justify-between items-center">
        <button 
          onClick={handleReset}
          className="flex items-center gap-2 group cursor-pointer bg-transparent border-none p-0 focus:outline-none transition-transform active:scale-95"
          title="Start New Reading"
        >
          <Sparkles className="w-6 h-6 text-amber-400 group-hover:text-purple-400 transition-colors duration-300" />
          <span className="font-display font-bold text-xl tracking-widest hidden sm:block">ASTRALIS</span>
        </button>
        
        <div className="flex gap-4">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className="relative px-4 py-2 cursor-pointer">
                <span className={`relative z-10 flex items-center gap-2 font-medium transition-colors duration-300 ${
                  isActive ? "text-amber-300" : "text-gray-300 hover:text-white"
                }`}>
                  <item.icon className="w-4 h-4" />
                  <span className="hidden sm:block">{item.label}</span>
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-xl border border-amber-500/30 box-glow"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
