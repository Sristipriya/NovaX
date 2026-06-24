"use client"
import * as React from "react"
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Link as LinkIcon, CheckCircle2, Clock, CheckCircle, Landmark } from "lucide-react"
import { 
  LineChart, Line, 
  BarChart, Bar, 
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts"
import { useTheme } from "next-themes"

// Dummy Data
const treasuryData = [
  { name: "Apr 20", usdc: 2400, xlm: 400 },
  { name: "Apr 21", usdc: 3800, xlm: 550 },
  { name: "Apr 22", usdc: 3200, xlm: 480 },
  { name: "Apr 23", usdc: 5900, xlm: 800 },
  { name: "Apr 24", usdc: 6800, xlm: 950 },
  { name: "Apr 25", usdc: 8450, xlm: 1240 },
]

const expenseData = [
  { name: "Infrastructure", value: 4200 },
  { name: "Payroll", value: 8900 },
  { name: "Marketing", value: 2100 },
]

const paymentStatusData = [
  { name: "Completed", value: 42, color: "#3b82f6" },
  { name: "Pending", value: 5, color: "#93c5fd" },
  { name: "Failed", value: 2, color: "#e2e8f0" },
]

const recentActivity = [
  { id: 1, text: "Payment link created — Vertex DAO", time: "2d ago", icon: LinkIcon, color: "text-muted-foreground" },
  { id: 2, text: "Payment received — 340.00 USDC from Atlas Labs", time: "5d ago", icon: ArrowDownRight, color: "text-blue-500" },
  { id: 3, text: "Payment received — 245.00 USDC from Northwind", time: "Apr 25", icon: ArrowDownRight, color: "text-blue-500" },
  { id: 4, text: "Payment received — 980.00 USDC from Stacked Labs", time: "Apr 24", icon: ArrowDownRight, color: "text-blue-500" },
  { id: 5, text: "Payment received — 75.50 USDC from Acme Vendor", time: "Apr 23", icon: ArrowDownRight, color: "text-blue-500" },
]

export function Dashboard() {
  const { theme } = useTheme()
  const isDark = theme === "dark"
  
  // Clean, subtle styling to match the screenshot
  const cardClass = "bg-card border border-border dark:border-white/10 rounded-2xl p-6 shadow-sm"
  const textMuted = "text-sm text-muted-foreground"
  const textValue = "text-2xl font-semibold mt-2 tracking-tight text-foreground"
  
  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Hello, NovaX Admin</h1>
        <p className="text-sm text-muted-foreground mt-1">NovaX Dashboard Demo</p>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className={cardClass}>
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <div className="p-1.5 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <Landmark className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium">Total Treasury</p>
          </div>
          <p className={textValue}>$8,450.00</p>
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <span className="font-mono bg-accent px-1 rounded">⬡</span> 1,240.50 XLM Vault balance
          </p>
        </div>

        <div className={cardClass}>
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <div className="p-1.5 rounded-md bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
              <ArrowDownRight className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium">Total Received</p>
          </div>
          <p className={textValue}>15,890.44 XLM</p>
          <p className="text-xs text-muted-foreground mt-2">All-time from payment links</p>
        </div>

        <div className={cardClass}>
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <div className="p-1.5 rounded-md bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
              <LinkIcon className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium">Payment Links</p>
          </div>
          <p className={textValue}>14</p>
          <p className="text-xs text-muted-foreground mt-2">Active links</p>
        </div>

        <div className={cardClass}>
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <div className="p-1.5 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium">Completed</p>
          </div>
          <p className={textValue}>42</p>
          <p className="text-xs text-muted-foreground mt-2">Successful payments</p>
        </div>

        <div className={cardClass}>
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <div className="p-1.5 rounded-md bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
              <Clock className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium">Pending</p>
          </div>
          <p className={textValue}>5</p>
          <p className="text-xs text-muted-foreground mt-2">Awaiting payment</p>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Treasury Overview Chart */}
        <div className={`${cardClass} lg:col-span-1 flex flex-col`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-foreground">Treasury Overview</h3>
              <p className="text-xs text-muted-foreground mt-1">Cumulative received over time</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </div>
          
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={treasuryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#333" : "#f0f0f0"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: isDark ? "#888" : "#a1a1aa" }} dy={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: isDark ? '#111' : '#fff', borderRadius: '8px', border: isDark ? '1px solid #333' : '1px solid #e2e8f0' }}
                  itemStyle={{ color: isDark ? '#fff' : '#000' }}
                />
                <Line type="monotone" dataKey="usdc" stroke="#3b82f6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-border dark:border-white/10">
            <div>
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span> USDC
              </p>
              <p className="text-lg font-semibold text-foreground mt-1">$8,450.00</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300"></span> XLM
              </p>
              <p className="text-lg font-semibold text-foreground mt-1">1,240.50</p>
            </div>
          </div>
        </div>

        {/* Operations Overview */}
        <div className={`${cardClass} flex flex-col justify-between`}>
          <div>
            <h3 className="font-semibold text-foreground mb-6">Operations Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Client Onboarding</span>
                <span className="text-muted-foreground font-medium">7 in progress</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Contributor Onboarding</span>
                <span className="text-muted-foreground font-medium">5 in progress</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Agency Onboarding</span>
                <span className="text-muted-foreground font-medium">3 in progress</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Workflows</span>
                <span className="text-muted-foreground font-medium">5 active</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50">
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">Tasks Overdue</p>
            <p className="text-xs text-red-500/80 mt-0.5">5 action needed</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className={cardClass}>
          <h3 className="font-semibold text-foreground mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className={`mt-0.5 ${item.color} bg-accent dark:bg-white/5 p-1.5 rounded-full h-fit`}>
                  <item.icon className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground leading-tight">{item.text}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Payments Breakdown */}
        <div className={cardClass}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Payments</h3>
              <p className="text-xs text-muted-foreground mt-1">Status breakdown</p>
            </div>
            <button className="text-xs font-medium text-blue-500 hover:text-blue-600 flex items-center gap-1">
              View all <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          
          <div className="flex items-center justify-center h-[180px]">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {paymentStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: isDark ? '#111' : '#fff', borderRadius: '8px', border: isDark ? '1px solid #333' : '1px solid #e2e8f0' }}
                  />
                </PieChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Top Expenses */}
        <div className={cardClass}>
          <h3 className="font-semibold text-foreground mb-6">Top Expenses</h3>
          <div className="h-[180px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={isDark ? "#333" : "#f0f0f0"} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: isDark ? "#888" : "#a1a1aa" }} width={80} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: isDark ? '#111' : '#fff', borderRadius: '8px', border: isDark ? '1px solid #333' : '1px solid #e2e8f0' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Compliance News */}
        <div className={cardClass}>
          <h3 className="font-semibold text-foreground mb-6">Compliance News</h3>
          
          <div className="space-y-5">
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">High Impact</span>
              <p className="text-sm font-medium text-foreground mt-2">EU MiCA reporting deadline moved up</p>
              <p className="text-xs text-muted-foreground mt-1">Action required for active Euro workflows.</p>
            </div>
            
            <div className="pt-5 border-t border-border dark:border-white/10">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">Medium Impact</span>
              <p className="text-sm font-medium text-foreground mt-2">US Travel Rule compliance update</p>
              <p className="text-xs text-muted-foreground mt-1">New thresholds applied for outgoing USD transfers.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
