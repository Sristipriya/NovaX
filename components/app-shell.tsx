"use client"
import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, CreditCard, Shield, Landmark, ArrowLeftRight,
  ShieldCheck, Scale, AlertTriangle, FileText, Settings,
  UserPlus, HelpCircle, Search, Bell, Send, ChevronDown, Rocket
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/Input"
import { ThemeToggle } from "./theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const sidebarNavItems = [
  {
    title: "WORKSPACE",
    items: [
      { title: "Overview", href: "/", icon: LayoutDashboard },
      { title: "Payments", href: "/app/payments", icon: CreditCard },
      { title: "Secure Vault", href: "/app/vault", icon: Shield, badge: "Beta", badgeColor: "bg-blue-500 text-white" },
      { title: "Treasury", href: "/app/treasury", icon: Landmark },
      { title: "Bridge", href: "/app/bridge", icon: ArrowLeftRight, badge: "New", badgeColor: "bg-primary text-primary-foreground" },
      { title: "Compliance", href: "/app/compliance", icon: ShieldCheck, badge: "5", badgeColor: "bg-primary text-primary-foreground" },
      { title: "Regulations", href: "/app/regulations", icon: Scale, badge: "3", badgeColor: "bg-primary text-primary-foreground" },
      { title: "Risk Reports", href: "/app/risk", icon: AlertTriangle, badge: "4", badgeColor: "bg-primary text-primary-foreground" },
      { title: "Document Vault", href: "/app/documents", icon: FileText },
      { title: "Settings", href: "/app/settings", icon: Settings },
    ]
  },
  {
    title: "QUICK ACTIONS",
    items: [
      { title: "Invite Team", href: "#", icon: UserPlus },
    ]
  }
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 h-screen sticky top-0 flex flex-col border-r border-border dark:border-white/10 bg-card hidden md:flex shrink-0">
        
        {/* Workspace Dropdown */}
        <div className="p-4 border-b border-border dark:border-white/10">
          <DropdownMenu>
            <DropdownMenuTrigger className="w-full flex items-center justify-between p-2 rounded-xl border border-border dark:border-white/10 hover:bg-accent hover:dark:bg-white/5 transition-all outline-none focus:ring-2 focus:ring-primary">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
                  <Rocket className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground leading-none">NovaX HQ</p>
                  <p className="text-xs text-muted-foreground mt-1">Founder</p>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-popover border-border">
              <DropdownMenuItem>Switch Workspace</DropdownMenuItem>
              <DropdownMenuItem>Create New Workspace</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4 px-3 scrollbar-hide space-y-6">
          {sidebarNavItems.map((group, i) => (
            <div key={i}>
              <h4 className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {group.title}
              </h4>
              <nav className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/')
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive 
                          ? "bg-accent dark:bg-white/10 text-foreground" 
                          : "text-muted-foreground hover:bg-accent/50 hover:dark:bg-white/5 hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="h-4 w-4" />
                        {item.title}
                      </div>
                      {item.badge && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${item.badgeColor}`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </nav>
            </div>
          ))}

          {/* Need Help Box */}
          <div className="mt-8 mx-2 p-4 rounded-xl border border-border dark:border-white/10 bg-accent/30 flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
              <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Need Help?</p>
              <p className="text-xs text-muted-foreground mt-0.5 cursor-pointer hover:underline">Chat with support</p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-border dark:border-white/10">
          <DropdownMenu>
            <DropdownMenuTrigger className="w-full flex items-center justify-between p-2 rounded-xl border border-transparent hover:border-border hover:dark:border-white/10 hover:bg-accent hover:dark:bg-white/5 transition-all outline-none">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">N</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground leading-none">NovaX Admin</p>
                  <p className="text-xs text-muted-foreground mt-1 truncate max-w-[120px]">admin@novax.io</p>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-500 focus:text-red-500">Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 sticky top-0 flex items-center justify-between px-8 border-b border-border dark:border-white/10 shrink-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-20">
          
          <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <span className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Workspaces
            </span>
            <span>/</span>
            <span className="text-foreground font-semibold">Overview</span>
          </div>

          <div className="flex items-center gap-4">
            {/* AI Command Bar (Visual Only) */}
            <div className="relative hidden lg:flex items-center max-w-sm mr-4">
              <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Ask NovaX Copilot... (Cmd+K)"
                className="w-[300px] pl-9 bg-accent/50 dark:bg-[#111] border-border dark:border-white/10 rounded-full text-sm h-9 focus-visible:ring-primary"
              />
            </div>
            
            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-2 border border-border dark:border-white/10 rounded-full text-muted-foreground dark:text-gray-400 hover:text-foreground dark:hover:text-white hover:bg-accent hover:dark:bg-white/5 transition-all">
                  <Send className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-popover dark:bg-[#111] border-border dark:border-white/10 text-foreground dark:text-white">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Messages</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border dark:bg-white/10" />
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No new messages
                  </div>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-2 border border-border dark:border-white/10 rounded-full text-muted-foreground dark:text-gray-400 hover:text-foreground dark:hover:text-white hover:bg-accent hover:dark:bg-white/5 transition-all relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">4</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-popover dark:bg-[#111] border-border dark:border-white/10 text-foreground dark:text-white">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border dark:bg-white/10" />
                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex gap-2 text-sm items-start">
                      <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5"></div>
                      <div>
                        <p className="font-medium text-foreground">Compliance Alert</p>
                        <p className="text-muted-foreground text-xs mt-0.5">EU MiCA reporting deadline moved up.</p>
                      </div>
                    </div>
                  </div>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1">
          {children}
        </div>
      </main>
    </div>
  )
}
