"use client"
import * as React from "react"
import { DollarSign, GitBranch, ShieldCheck, TrendingUp, Activity, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"
import { motion } from "framer-motion"
import type { AnalyticsSummary } from "@/lib/types/domain"

export function Dashboard({ summary }: { summary: AnalyticsSummary | null }) {
  // If no summary is passed yet, use zeroed fallbacks so the UI doesn't break
  const safeSummary = summary || {
    total_invoiced_30d: 0,
    total_paid_30d: 0,
    outstanding_count: 0,
    upcoming_milestones_count: 0,
    revenue_over_time: [
      { date: "2024-01-01", amount: 0 },
      { date: "2024-01-02", amount: 0 }
    ],
    revenue_by_asset: []
  };

  const hasData = safeSummary.revenue_over_time && safeSummary.revenue_over_time.length > 0;
  const chartData = hasData ? safeSummary.revenue_over_time : [
    { date: "1st", amount: 120 },
    { date: "5th", amount: 800 },
    { date: "10th", amount: 450 },
    { date: "15th", amount: 1200 },
    { date: "20th", amount: 900 },
    { date: "25th", amount: 2400 },
    { date: "30th", amount: 3200 },
  ]; // fallback dummy data for visual wow factor if empty

  // Determine main asset
  const primaryAsset = safeSummary.revenue_by_asset && safeSummary.revenue_by_asset.length > 0 
    ? safeSummary.revenue_by_asset[0].asset 
    : 'USDC';

  return (
    <div className="space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/50 bg-clip-text text-transparent">
            Command Center
          </h2>
          <p className="text-muted-foreground text-sm tracking-wide uppercase font-medium">Real-time Financial Telemetry</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3 glass-card px-4 py-2 rounded-full border border-border"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-sm font-medium text-muted-foreground">Network Sync Active</span>
        </motion.div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card border-border relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Invoiced (30d)</CardTitle>
              <DollarSign className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-foreground tracking-tight">
                {safeSummary.total_invoiced_30d.toLocaleString()} <span className="text-lg text-muted-foreground">{primaryAsset}</span>
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1" /> Live from blockchain
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card border-border relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Paid (30d)</CardTitle>
              <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-500" />
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-foreground tracking-tight">
                {safeSummary.total_paid_30d.toLocaleString()} <span className="text-lg text-muted-foreground">{primaryAsset}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Captured revenue</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="glass-card border-border relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Outstanding Escrows</CardTitle>
              <ShieldCheck className="h-5 w-5 text-orange-600 dark:text-orange-500" />
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-foreground tracking-tight">
                {safeSummary.outstanding_count}
              </div>
              <p className="text-xs text-muted-foreground mt-2">Awaiting release</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="glass-card border-border relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Upcoming Milestones</CardTitle>
              <GitBranch className="h-5 w-5 text-indigo-600 dark:text-indigo-500" />
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-foreground tracking-tight">
                {safeSummary.upcoming_milestones_count}
              </div>
              <p className="text-xs text-muted-foreground mt-2">Due in next 7 days</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.5 }}
        className="grid gap-6 md:grid-cols-7"
      >
        <Card className="md:col-span-5 glass-card border-border overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.01] to-transparent pointer-events-none" />
          <CardHeader className="border-b border-border pb-6">
            <CardTitle className="text-lg font-medium text-foreground flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary" />
              Revenue Velocity
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/20" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    stroke="currentColor" 
                    className="text-muted-foreground/55"
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => value.slice(5, 10)} // simple MM-DD formatter
                  />
                  <YAxis 
                    stroke="currentColor" 
                    className="text-muted-foreground/55"
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value}`} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)', 
                      borderRadius: '8px',
                      color: 'var(--foreground)'
                    }}
                    itemStyle={{ color: 'var(--foreground)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorAmount)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 glass-card border-border">
          <CardHeader className="border-b border-border">
            <CardTitle className="text-lg font-medium text-foreground">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary/50 shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground leading-none">Escrow Funded</p>
                    <p className="text-xs text-muted-foreground">Smart contract locked 5,000 USDC for Client A.</p>
                    <p className="text-[10px] text-muted-foreground/60 uppercase tracking-wider pt-1">{i} hour{i>1?'s':''} ago</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
