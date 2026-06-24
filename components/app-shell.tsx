"use client"
import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Settings, Bot, Search, GitBranch, ShieldCheck, FileCheck, SplitSquareHorizontal, Bell, LogOut, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ThemeToggle } from "@/components/theme-toggle"

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <div className="hidden w-64 flex-col border-r bg-muted/20 sm:flex">
        <div className="flex h-14 items-center px-4 border-b">
          <Link href="/app" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="h-6 w-6 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-bold">N</div>
            <span>NovaX OS</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-4">
          <nav className="grid gap-1 px-2">
            <Link href="/app">
              <span className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground", pathname === "/app" ? "bg-accent" : "transparent")}>
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </span>
            </Link>
            <Link href="/app/workflows">
              <span className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground", pathname?.startsWith("/app/workflows") ? "bg-accent" : "transparent")}>
                <GitBranch className="h-4 w-4" /> Workflows
              </span>
            </Link>
            <Link href="/app/escrow">
              <span className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground", pathname === "/app/escrow" ? "bg-accent" : "transparent")}>
                <ShieldCheck className="h-4 w-4" /> Active Deals
              </span>
            </Link>
            <Link href="/app/compliance">
              <span className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground", pathname === "/app/compliance" ? "bg-accent" : "transparent")}>
                <FileCheck className="h-4 w-4" /> Compliance (KYB)
              </span>
            </Link>
            
            <Separator className="my-4" />
            
            <Link href="/app/settings">
              <span className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground", pathname === "/app/settings" ? "bg-accent" : "transparent")}>
                <Settings className="h-4 w-4" /> Settings
              </span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:px-6">
          <div className="flex flex-1 items-center gap-4">
            <form className="relative flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search workflows..."
                className="w-full rounded-md border bg-background pl-8 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary md:w-[300px]"
              />
            </form>
          </div>
          <ThemeToggle />
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger className="rounded-full outline-none focus:ring-2 focus:ring-primary">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="Avatar" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 overflow-auto bg-muted/10 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
