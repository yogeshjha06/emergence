"use client"

import { useState } from "react"
import { ChevronRight, Zap, Settings, Play, BarChart3, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { API_CONFIG } from "@/lib/api/config"

interface SidebarEnergyProps {
  activeSection: string
  onSectionChange: (section: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function SidebarEnergy({ activeSection, onSectionChange, collapsed, onToggleCollapse }: SidebarEnergyProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>("power-overview")

  const sections = [
    {
      id: "power-overview",
      icon: BarChart3,
      label: "Power Overview",
      hasSubmenu: true,
      apis: API_CONFIG.energyApis.map((api) => ({
        id: api.id,
        name: api.name,
        description: api.description,
      })),
    },
    {
      id: "playground",
      icon: Play,
      label: "API Playground",
      hasSubmenu: false,
      apis: [],
    },
    {
      id: "intelligence",
      icon: Settings,
      label: "Intelligence",
      hasSubmenu: false,
      apis: [],
    },
    {
      id: "storyboard",
      icon: Palette,
      label: "Storyboard",
      hasSubmenu: false,
      apis: [],
    },
  ]

  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId)
    if (sectionId === "power-overview") {
      setExpandedSection(expandedSection === "power-overview" ? null : "power-overview")
    } else {
      setExpandedSection(null)
    }
  }

  return (
    <div
      className={`${collapsed ? "w-16" : "w-72"} bg-neutral-900 border-r border-neutral-700 transition-all duration-300 fixed md:relative z-50 md:z-auto h-full overflow-y-auto`}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-8">
          <div className={`${collapsed ? "hidden" : "block"}`}>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-5 h-5 text-orange-500" />
              <h1 className="text-orange-500 font-bold text-lg tracking-wider">EMERGENCE</h1>
            </div>
            <p className="text-neutral-500 text-xs">INDIA POWER INDEX  V.1.0.0</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="text-neutral-400 hover:text-orange-500"
          >
            <ChevronRight className={`w-4 h-4 transition-transform ${collapsed ? "" : "rotate-180"}`} />
          </Button>
        </div>

        <nav className="space-y-2">
          {sections.map((section) => (
            <div key={section.id}>
              <button
                onClick={() => handleSectionClick(section.id)}
                className={`w-full flex items-center gap-3 p-3 rounded transition-colors ${
                  activeSection === section.id
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800"
                }`}
              >
                <section.icon className="w-5 h-5" />
                {!collapsed && <span className="text-sm font-medium flex-1 text-left">{section.label}</span>}
                {!collapsed && section.hasSubmenu && (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${expandedSection === section.id ? "rotate-90" : ""}`}
                  />
                )}
              </button>

              {!collapsed && expandedSection === section.id && section.apis.length > 0 && (
                <div className="ml-6 space-y-1 mt-2 border-l border-neutral-700 pl-3">
                  {section.apis.map((api) => (
                    <button
                      key={api.id}
                      onClick={() => onSectionChange(`api-${api.id}`)}
                      className={`w-full text-left text-xs p-2 rounded transition-colors ${
                        activeSection === `api-${api.id}`
                          ? "bg-orange-500/20 text-orange-400"
                          : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      <div className="font-medium">{api.name}</div>
                      <div className="text-xs text-neutral-600">{api.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div className="mt-8 p-4 bg-neutral-800 border border-neutral-700 rounded">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-white">SYSTEM ACTIVE</span>
            </div>
            <div className="text-xs text-neutral-500 space-y-1">
              <div>APIs: {API_CONFIG.energyApis.length} LOADED</div>
              <div>REGIONS: 4 ACTIVE</div>
              <div>STATUS: ONLINE</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
