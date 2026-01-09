"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { createPortal } from "react-dom"
import { navigateToSection, navigateToTop } from "@/utils/navigation"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface SimpleNavBarProps {
  items: NavItem[]
  className?: string
}

export function SimpleNavBar({ items, className }: SimpleNavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Scroll spy simplificado
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = 100; // Offset para mejor detección

      let currentSection = items[0]?.name || "";

      // Encontrar la sección actual
      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        const hashIndex = item.url.indexOf('#')
        if (hashIndex >= 0) {
          const id = item.url.slice(hashIndex + 1)
          const element = document.getElementById(id)
          if (element) {
            const sectionTop = element.offsetTop
            if (scrollY + threshold >= sectionTop) {
              currentSection = item.name
              break
            }
          }
        }
      }

      if (currentSection && currentSection !== activeTab) {
        setActiveTab(currentSection)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Ejecutar una vez al montar

    return () => window.removeEventListener('scroll', handleScroll)
  }, [items, activeTab])

  const handleNavigation = (item: NavItem) => {
    const hashIndex = item.url.indexOf('#')
    if (hashIndex >= 0) {
      const id = item.url.slice(hashIndex + 1)
      setActiveTab(item.name)
      
      if (id === 'top') {
        navigateToTop();
      } else {
        // Navegación directa para el navbar secundario
        const element = document.getElementById(id);
        if (element) {
          if (id === 'top') {
            // Para el top, ir al inicio
            window.scrollTo({
              top: 0,
              behavior: 'smooth'
            });
          } else {
            // Para otras secciones: ir directamente al elemento
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
          
          window.history.pushState(null, '', `#${id}`);
        }
      }
    }
  };

  const content = (
    <div
      className={cn(
        "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-40 mb-[calc(1rem+env(safe-area-inset-bottom,0))] sm:pt-[calc(1rem+env(safe-area-inset-top,0))] pointer-events-none",
        className,
      )}
      id="tubelight-navbar"
      style={{
        // Fix simplificado para iOS
        transform: 'translateX(-50%)',
        WebkitTransform: 'translateX(-50%)',
        position: 'fixed',
        zIndex: 40
      }}
    >
      <div 
        className="flex items-center gap-2 py-1 px-1 rounded-full border text-white border-white/20 pointer-events-auto"
        style={{
          // Estilo simplificado para iOS
          backgroundColor: 'rgba(17, 24, 39, 0.95)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}
      >
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <button
              key={item.name}
              onClick={() => handleNavigation(item)}
              className={cn(
                "relative cursor-pointer text-xs sm:text-sm font-semibold px-3 py-1 rounded-full",
                isActive
                  ? "bg-converzia-lime text-converzia-dark"
                  : "text-white"
              )}
              style={{
                // Estilos inline para iOS
                transition: 'all 0.3s ease',
                WebkitTapHighlightColor: 'transparent',
                WebkitTouchCallout: 'none',
                WebkitUserSelect: 'none',
                userSelect: 'none'
              }}
              type="button"
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={16} strokeWidth={2.2} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute inset-0 bg-converzia-lime/20 rounded-full -z-10"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )

  if (typeof document !== "undefined") {
    return createPortal(content, document.body)
  }
  return content
}
