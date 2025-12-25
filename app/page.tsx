"use client"

import { useState } from "react"
import { RefreshCw, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarEnergy } from "@/components/sidebar-energy"
import EnergyDashboard from "./energy-dashboard/page"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function EnergyApp() {
  const [activeSection, setActiveSection] = useState("power-overview")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [notifications, setNotifications] = useState(0)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    
    // Clear browser cache for API calls
    if ('caches' in window) {
      const cacheNames = await caches.keys()
      await Promise.all(cacheNames.map(name => caches.delete(name)))
    }
    
    // Trigger refresh
    setRefreshTrigger(prev => prev + 1)
    
    toast({
      title: "Dashboard Refreshed",
      description: "Cache cleared and fresh data loaded",
      duration: 5000,
    })
    
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const handleNotifications = () => {
    setNotifications(0)
    toast({
      title: "Notifications",
      description: "No new alerts",
      duration: 5000,
    })
  }

  return (
    <div className="flex h-screen bg-neutral-950">
      <SidebarEnergy
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Mobile Overlay */}
      {!sidebarCollapsed && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarCollapsed(true)} />
      )}

      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${!sidebarCollapsed ? "" : ""}`}>
        {/* Top Toolbar */}
        <div className="h-16 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-4 md:px-6">
          <div className="text-sm text-neutral-400">
            ENERGY DASHBOARD / <span className="text-orange-500">{activeSection.toUpperCase().replace("-", " ")}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs text-neutral-500 hidden sm:block">LAST UPDATE: {new Date().toLocaleString()}</div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-neutral-400 hover:text-orange-500 relative"
              onClick={handleNotifications}
            >
              <Bell className="w-4 h-4" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-neutral-400 hover:text-orange-500" 
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        <EnergyDashboard activeSection={activeSection} refreshTrigger={refreshTrigger} />
      </div>
      <Toaster />
    </div>
  )
}
