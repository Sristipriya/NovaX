"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="border border-border dark:border-white/10 rounded-lg text-muted-foreground dark:text-gray-400 hover:text-foreground dark:hover:text-white hover:bg-accent hover:dark:bg-white/5 transition-all">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover dark:bg-[#111] border-border dark:border-white/10 text-foreground dark:text-white">
        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent hover:dark:bg-white/5 focus:bg-accent focus:dark:bg-white/5" onClick={() => setTheme("light")}>
            Light
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent hover:dark:bg-white/5 focus:bg-accent focus:dark:bg-white/5" onClick={() => setTheme("dark")}>
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent hover:dark:bg-white/5 focus:bg-accent focus:dark:bg-white/5" onClick={() => setTheme("system")}>
            System
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
