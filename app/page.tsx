"use client";

import React, { useState, useEffect, useRef } from 'react';
import { PrismaHero } from '@/components/ui/prisma-hero';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  ShieldCheck, 
  GitBranch, 
  Zap, 
  Layers, 
  Globe, 
  Play, 
  RefreshCw, 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  Server, 
  Activity,
  Lock,
  ChevronRight
} from 'lucide-react';

/* ---------------- Vengeance UI Helper Components ---------------- */

// Corner crosshairs (+)
const CornerPlus = () => (
  <>
    <span className="absolute -top-2 -left-2 font-mono text-sm text-cyan-500/50 pointer-events-none select-none z-10">+</span>
    <span className="absolute -top-2 -right-2 font-mono text-sm text-cyan-500/50 pointer-events-none select-none z-10">+</span>
    <span className="absolute -bottom-3 -left-2 font-mono text-sm text-cyan-500/50 pointer-events-none select-none z-10">+</span>
    <span className="absolute -bottom-3 -right-2 font-mono text-sm text-cyan-500/50 pointer-events-none select-none z-10">+</span>
  </>
);

// Cyberpunk border lines
const CyberBorder = () => (
  <div className="absolute inset-0 border border-white/5 pointer-events-none">
    <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    <div className="absolute left-0 top-4 bottom-4 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
    <div className="absolute right-0 top-4 bottom-4 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
  </div>
);

// Technical Grid Background
const TechGrid = () => (
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
);

// Section Header with Vengeance Typography
const VengeanceHeader = ({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div 
      ref={ref}
      style={{ opacity }}
      className="mb-20 md:mb-28 flex flex-col items-center text-center relative px-4"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="h-[1px] w-8 bg-cyan-500/50" />
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-400 font-medium">
          {label}
        </span>
        <span className="h-[1px] w-8 bg-cyan-500/50" />
      </div>
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-light uppercase tracking-[0.18em] text-white max-w-4xl leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs md:text-sm font-mono tracking-[0.15em] text-white/40 mt-6 max-w-xl uppercase">
          // {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<'freelancer' | 'ngo' | 'marketplace'>('freelancer');
  
  // Interactive Simulation Sandbox State
  const [simStep, setSimStep] = useState<number>(0);
  const [simRunning, setSimRunning] = useState<boolean>(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "NOVAX // CORE_SYSTEM_INITIALIZED",
    "READY FOR SETTLEMENT INSTRUCTION..."
  ]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const simulateFlow = async () => {
    if (simRunning) return;
    setSimRunning(true);
    setSimStep(1);
    setTerminalLogs([
      "NOVAX // CORE_SYSTEM_INITIALIZED",
      "INITIATING SETTLEMENT PIPELINE...",
      "[01] LOCKING FUNDS: Client deposited 2,500 USDC to Soroban Vault...",
      "STALLAR_TX: dx8f2h... SUCCESS (Ledger 104291)"
    ]);

    await new Promise(r => setTimeout(r, 1500));
    setSimStep(2);
    setTerminalLogs(prev => [
      ...prev,
      "[02] ENFORCING COMPLIANCE: Querying jurisdiction rules...",
      "COMPLIANCE_ENGINE: AML/KYB cleared. Oracles signature matches."
    ]);

    await new Promise(r => setTimeout(r, 1500));
    setSimStep(3);
    setTerminalLogs(prev => [
      ...prev,
      "[03] CONTRACT RESOLUTION: Executing payout instructions...",
      "SOROBAN_VM: Validating milestone completion criteria... TRUE."
    ]);

    await new Promise(r => setTimeout(r, 1500));
    setSimStep(4);
    setTerminalLogs(prev => [
      ...prev,
      "[04] DISBURSING ASSETS: Routing splits via Stellar Rails...",
      "REVENUE_SPLIT: 70% to Dev Wallet (1,750 USDC) // 30% to Agency (750 USDC)",
      "SETTLEMENT COMPLETED IN 4.5 SECONDS // UPTIME 100%"
    ]);
    setSimRunning(false);
  };

  const resetFlow = () => {
    setSimStep(0);
    setSimRunning(false);
    setTerminalLogs([
      "NOVAX // CORE_SYSTEM_INITIALIZED",
      "READY FOR SETTLEMENT INSTRUCTION..."
    ]);
  };

  return (
    <main className="bg-[#020817] text-white overflow-hidden relative selection:bg-cyan-500/20 font-body">
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-violet-500 to-teal-500 z-50 origin-[0%]" 
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <PrismaHero />

      {/* Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* SECTION 1: ARCHITECTURE BLUEPRINT (THE MODULAR KERNEL) */}
      <section id="product" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
        <TechGrid />
        
        <VengeanceHeader 
          label="01 // System Architecture"
          title="The Programmable Kernel"
          subtitle="Modular, composable, and settled on-chain"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative items-stretch">
          
          {/* Left panel: Code blueprint description */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative rounded-2xl bg-white/[0.02] border border-white/10 p-8 flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            <CyberBorder />
            <CornerPlus />
            
            <div>
              <div className="font-mono text-xs text-cyan-400 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                KERNEL_SPECS_V1
              </div>
              <h3 className="text-2xl font-light uppercase tracking-wider mb-6 text-white leading-snug">
                An Operating System, <span className="text-white/40">Not a Feature.</span>
              </h3>
              <p className="text-sm font-mono tracking-wide leading-relaxed text-white/50 mb-6 uppercase">
                NovaX replaces fragmented software with a unified financial protocol. Install or swap core transaction modules directly on Stellar's testnet.
              </p>
            </div>

            <div className="border-t border-white/5 pt-6 mt-8 font-mono text-[10px] text-white/30 space-y-2 uppercase">
              <div className="flex justify-between">
                <span>MODULE_COMPATIBILITY</span>
                <span className="text-cyan-400">SOROBAN VM // WASM</span>
              </div>
              <div className="flex justify-between">
                <span>SETTLEMENT_RAILS</span>
                <span className="text-violet-400">STELLAR CORE // L1</span>
              </div>
              <div className="flex justify-between">
                <span>TRANSACTION_GAS</span>
                <span className="text-teal-400">&lt; 0.00001 XLM</span>
              </div>
            </div>
          </motion.div>

          {/* Right panel: Blueprint Grid Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {[
              {
                icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
                title: "Escrow Vaults",
                desc: "Secure funds inside automated smart contracts. Payouts release when milestone criteria are locked.",
                code: "SRB_VAULT_MOD"
              },
              {
                icon: <Zap className="w-6 h-6 text-violet-400" />,
                title: "Instant Clearing",
                desc: "Bypass intermediary clearing systems. Payments are finalized globally in 3 to 5 seconds.",
                code: "STLR_SETTLE_MOD"
              },
              {
                icon: <GitBranch className="w-6 h-6 text-teal-400" />,
                title: "Payout Splits",
                desc: "Branch disbursements dynamically. Route margins to affiliates and developers in a single transaction block.",
                code: "ASSET_ROUTER_MOD"
              },
              {
                icon: <Globe className="w-6 h-6 text-white" />,
                title: "Smart Compliance",
                desc: "Block illegal transactions and enforce jurisdictional rules autonomously before routing funds.",
                code: "KYB_ORACLE_MOD"
              }
            ].map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 p-6 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-lg"
              >
                <CornerPlus />
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-white/[0.03] border border-white/10 rounded-xl">
                      {card.icon}
                    </div>
                    <span className="font-mono text-[10px] text-white/30 tracking-widest">{card.code}</span>
                  </div>
                  <h4 className="text-lg font-light uppercase tracking-widest text-white mb-2">{card.title}</h4>
                  <p className="text-xs text-white/50 leading-relaxed font-mono uppercase tracking-wide">{card.desc}</p>
                </div>
                <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                  <span className="text-[9px] font-mono text-cyan-400/70 tracking-widest uppercase">STATUS: ACTIVE</span>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-cyan-400 transition-colors group-hover:translate-x-1 duration-200" />
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* SECTION 2: STELLAR SETTLEMENT SANDBOX (LIVE SIMULATOR) */}
      <section id="how-it-works" className="py-32 bg-black/40 relative px-6 md:px-12">
        <TechGrid />
        
        <VengeanceHeader 
          label="02 // Live Operations Control"
          title="Settlement Sandbox"
          subtitle="Simulate a real-time, compliance-backed Stellar escrow payout flow"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative items-center">
          
          {/* Left Side: Dynamic Pipeline flow map */}
          <div className="lg:col-span-7 flex flex-col gap-6 relative">
            <div className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-white/5 pointer-events-none hidden md:block" />
            
            {[
              {
                step: 1,
                title: "ESCROW_VAULT_FUNDED",
                desc: "Client locks 2,500 USDC on Soroban Contract.",
                tag: "DEPOSIT"
              },
              {
                step: 2,
                title: "COMPLIANCE_VERIFIED",
                desc: "Autonomous KYB / AML rules check runs successfully.",
                tag: "ORACLE"
              },
              {
                step: 3,
                title: "MILESTONE_RELEASE_TRIGGER",
                desc: "Core verification detects milestone acceptance.",
                tag: "STATE"
              },
              {
                step: 4,
                title: "STELLAR_SETTLEMENT_ROUTING",
                desc: "70% routes to Freelancer, 30% routes to Agency wallet.",
                tag: "DISBURSE"
              }
            ].map((node) => {
              const isActive = simStep >= node.step;
              const isPending = simStep === node.step - 1 && simRunning;
              
              return (
                <motion.div
                  key={node.step}
                  className={`flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl border transition-all duration-500 relative ${
                    isActive 
                      ? 'bg-cyan-500/[0.03] border-cyan-500/30 shadow-glow-cyan/5' 
                      : isPending 
                      ? 'bg-white/[0.02] border-violet-500/40 animate-pulse'
                      : 'bg-white/[0.01] border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Node circle status */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono text-sm font-semibold transition-all duration-500 ${
                      isActive 
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/40 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                        : isPending
                        ? 'bg-violet-500/15 text-violet-400 border border-violet-500/40'
                        : 'bg-white/5 text-white/30 border border-white/10'
                    }`}>
                      {isActive ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        `0${node.step}`
                      )}
                    </div>
                    <div className="md:hidden">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                        {node.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className={`text-sm font-mono tracking-widest uppercase transition-colors duration-500 ${
                        isActive ? 'text-white' : 'text-white/40'
                      }`}>
                        {node.title}
                      </h4>
                      <span className="hidden md:inline-block font-mono text-[9px] uppercase tracking-widest text-white/30 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                        {node.tag}
                      </span>
                    </div>
                    <p className={`text-xs font-mono uppercase tracking-wider transition-colors duration-500 ${
                      isActive ? 'text-white/60' : 'text-white/20'
                    }`}>
                      {node.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Side: Command Console Output */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative rounded-2xl bg-black/80 border border-white/10 p-6 flex flex-col justify-between overflow-hidden shadow-2xl min-h-[420px]"
          >
            <CyberBorder />
            <CornerPlus />
            
            {/* Header console */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs uppercase tracking-widest text-white/80">NOVAX // CMD_CENTER</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${simRunning ? 'bg-amber-400 animate-pulse' : 'bg-cyan-400'}`} />
                <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">
                  {simRunning ? 'EXECUTING_TX' : 'SYSTEM_READY'}
                </span>
              </div>
            </div>

            {/* Scrollable logs screen */}
            <div className="flex-1 font-mono text-[10px] text-cyan-400/80 leading-relaxed uppercase tracking-wider space-y-3 max-h-[260px] overflow-y-auto mb-6 pr-2">
              <AnimatePresence>
                {terminalLogs.map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={log.startsWith('[0') ? 'text-white border-l border-cyan-500/40 pl-2' : ''}
                  >
                    &gt; {log}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Console actions */}
            <div className="flex gap-4 border-t border-white/5 pt-4">
              <button
                disabled={simRunning}
                onClick={simulateFlow}
                className="flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {simRunning ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    PROCESSING
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-black" />
                    SIMULATE FLOW
                  </>
                )}
              </button>
              <button
                disabled={simRunning}
                onClick={resetFlow}
                className="py-3 px-4 rounded-xl border border-white/10 hover:bg-white/5 font-mono text-xs text-white/60 hover:text-white uppercase tracking-widest transition-all duration-300 disabled:opacity-40"
              >
                RESET
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* SECTION 3: MODULAR WORKSPACE VERTICALS */}
      <section id="workspaces" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
        <TechGrid />
        
        <VengeanceHeader 
          label="03 // Workspaces Overview"
          title="Structured Operating Units"
          subtitle="Pre-configured module clusters designed for global payout pipelines"
        />

        {/* Tab selection for workspaces */}
        <div className="flex justify-center gap-2 md:gap-4 mb-16 max-w-lg mx-auto border border-white/10 rounded-full p-1.5 bg-white/[0.02] backdrop-blur">
          {[
            { id: 'freelancer', label: 'Freelancer OS' },
            { id: 'ngo', label: 'NGO / Aid OS' },
            { id: 'marketplace', label: 'Marketplace OS' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2 px-4 rounded-full font-mono text-[10px] md:text-xs uppercase tracking-widest transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-cyan-500 text-black font-semibold shadow-glow-cyan/20' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Display of Workspace cards */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {activeTab === 'freelancer' && (
              <motion.div
                key="freelancer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-7 relative rounded-2xl bg-white/[0.02] border border-cyan-500/20 p-8 flex flex-col justify-between overflow-hidden shadow-2xl">
                  <CornerPlus />
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded bg-cyan-500/5">
                    AVAILABLE_NOW
                  </div>
                  <div>
                    <h3 className="text-3xl font-light uppercase tracking-widest mb-6">Freelancer OS</h3>
                    <p className="text-sm font-mono tracking-wide leading-relaxed text-white/60 mb-8 uppercase">
                      The core pipeline for freelancers and agile agencies working with global customers. Issue smart invoices, configure multi-milestone escrows, and automatically split team payments globally.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-8 font-mono text-xs uppercase tracking-wider text-white/50">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>Escrow Escorts</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>USDC & Stellar Rails</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>Auto split routing</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>Local currency reporting</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 border-t border-white/5 pt-6 mt-8">
                    <Link href="/app" className="py-3.5 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-semibold uppercase tracking-widest text-center transition-all duration-300 hover:shadow-glow-cyan">
                      LAUNCH FREELANCER OS
                    </Link>
                    <Link href="/docs" className="py-3.5 px-6 rounded-xl border border-white/10 hover:bg-white/5 text-white/80 hover:text-white font-mono text-xs uppercase tracking-widest text-center transition-all duration-300">
                      READ MODULE_SPEC
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative rounded-2xl bg-white/[0.01] border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-xl font-mono text-xs text-white/40">
                  <CornerPlus />
                  <div>
                    <h4 className="text-white uppercase tracking-widest font-semibold mb-6">// CORE_FLOWS_LEDGER</h4>
                    <div className="space-y-4 border-l border-white/5 pl-4">
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">TX_SPLIT_DISBURSE</div>
                        <div className="text-[10px] text-cyan-400/80">INVOICE_ID #10291 // 70% DEV / 30% ORG</div>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">SOROBAN_ESCROW_VAULT</div>
                        <div className="text-[10px] text-cyan-400/80">2,500 USDC SECURED ON-CHAIN // RELEASE_OK</div>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">USD_TO_XLM_FX_SWAP</div>
                        <div className="text-[10px] text-cyan-400/80">PATHFINDER ROUTER // FEE &lt; 0.01%</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 border-t border-white/5 pt-4 text-[10px] text-white/30 uppercase">
                    SYSTEM_STABILITY: STABLE // LEDGER: 91024-STELLAR
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ngo' && (
              <motion.div
                key="ngo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-7 relative rounded-2xl bg-white/[0.02] border border-violet-500/20 p-8 flex flex-col justify-between overflow-hidden shadow-2xl">
                  <CornerPlus />
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-violet-400 border border-violet-500/30 px-3 py-1 rounded bg-violet-500/5">
                    DEVELOPMENT_PIPELINE
                  </div>
                  <div>
                    <h3 className="text-3xl font-light uppercase tracking-widest mb-6">Aid & NGO OS</h3>
                    <p className="text-sm font-mono tracking-wide leading-relaxed text-white/60 mb-8 uppercase">
                      Transparent, auditable batch disbursements built to withstand regulatory audit. Instantly payout thousands of global recipients using mobile money networks connected via Stellar Anchors.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-8 font-mono text-xs uppercase tracking-wider text-white/50">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-violet-400" />
                        <span>Batch payouts engine</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-violet-400" />
                        <span>SEP-24 Anchor integrations</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-violet-400" />
                        <span>Cryptographic audit trial</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-violet-400" />
                        <span>Mobile Wallet mapping</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 border-t border-white/5 pt-6 mt-8">
                    <button disabled className="py-3.5 px-6 rounded-xl border border-white/10 text-white/40 font-mono text-xs uppercase tracking-widest cursor-not-allowed flex items-center justify-center gap-2">
                      <Lock className="w-3.5 h-3.5" />
                      JOIN WAITLIST
                    </button>
                    <Link href="/docs" className="py-3.5 px-6 rounded-xl border border-white/10 hover:bg-white/5 text-white/80 hover:text-white font-mono text-xs uppercase tracking-widest text-center transition-all duration-300">
                      READ DESIGN_SPEC
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative rounded-2xl bg-white/[0.01] border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-xl font-mono text-xs text-white/40">
                  <CornerPlus />
                  <div>
                    <h4 className="text-white uppercase tracking-widest font-semibold mb-6">// COMPLIANCE_STANDARDS</h4>
                    <div className="space-y-4 border-l border-white/5 pl-4">
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">SEP-31 (RECEIVER API)</div>
                        <div className="text-[10px] text-white/40">Guarantees compliance mapping to local financial operators.</div>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">SEP-24 (DEPOSIT/WITHDRAW)</div>
                        <div className="text-[10px] text-white/40">Ensures fluid fiat-to-crypto liquidity flow at stellar edges.</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 border-t border-white/5 pt-4 text-[10px] text-white/30 uppercase">
                    REGULATORY_TIER: TIER_A // AUDITABILITY 100%
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'marketplace' && (
              <motion.div
                key="marketplace"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-7 relative rounded-2xl bg-white/[0.02] border border-teal-500/20 p-8 flex flex-col justify-between overflow-hidden shadow-2xl">
                  <CornerPlus />
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-teal-400 border border-teal-500/30 px-3 py-1 rounded bg-teal-500/5">
                    DEVELOPMENT_PIPELINE
                  </div>
                  <div>
                    <h3 className="text-3xl font-light uppercase tracking-widest mb-6">Marketplace OS</h3>
                    <p className="text-sm font-mono tracking-wide leading-relaxed text-white/60 mb-8 uppercase">
                      Escrow-backed global marketplaces. Automated payment splitting between merchant, platform, and delivery operators. Build buyer safety guarantees directly into code.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-8 font-mono text-xs uppercase tracking-wider text-white/50">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        <span>Escrow merchant vaults</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        <span>Multi-party settlement split</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        <span>Dispute Resolution trigger</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        <span>USDC & XLM liquidity</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 border-t border-white/5 pt-6 mt-8">
                    <button disabled className="py-3.5 px-6 rounded-xl border border-white/10 text-white/40 font-mono text-xs uppercase tracking-widest cursor-not-allowed flex items-center justify-center gap-2">
                      <Lock className="w-3.5 h-3.5" />
                      JOIN WAITLIST
                    </button>
                    <Link href="/docs" className="py-3.5 px-6 rounded-xl border border-white/10 hover:bg-white/5 text-white/80 hover:text-white font-mono text-xs uppercase tracking-widest text-center transition-all duration-300">
                      READ DESIGN_SPEC
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative rounded-2xl bg-white/[0.01] border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-xl font-mono text-xs text-white/40">
                  <CornerPlus />
                  <div>
                    <h4 className="text-white uppercase tracking-widest font-semibold mb-6">// SETTLEMENT_ROUTING</h4>
                    <div className="space-y-4 border-l border-white/5 pl-4">
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">PLATFORM_FEES_AUTO</div>
                        <div className="text-[10px] text-white/40">Platform locks 3% commission in real-time on checkout event.</div>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="text-white/60 font-semibold mb-1">SELLER_VAULT_ROUTING</div>
                        <div className="text-[10px] text-white/40">97% remains locked until delivery proof confirmation.</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 border-t border-white/5 pt-4 text-[10px] text-white/30 uppercase">
                    CONTRACT_CLASS: EN_ESCROW // COMPLIANCE_OK
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* SECTION 4: SECURITY & VERIFICATION ENGINE (COMPLIANCE SYSTEM) */}
      <section className="py-32 bg-black/40 relative px-6 md:px-12">
        <TechGrid />
        
        <VengeanceHeader 
          label="04 // Security & Compliance Engine"
          title="Cryptographic Guardrails"
          subtitle="Soroban VM sandboxing meets strict Stellar compliance guidelines"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Security specs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl mt-1 text-cyan-400">
                <Server className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-light uppercase tracking-widest text-white mb-2">Isolated VM Execution</h4>
                <p className="text-sm font-mono uppercase tracking-wider text-white/50 leading-relaxed">
                  Soroban Smart Contracts run inside a WASM sandbox. This isolation guarantees that resource constraints are strictly checked, preventing gas exhaustion attacks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-violet-500/10 border border-violet-500/20 rounded-xl mt-1 text-violet-400">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-light uppercase tracking-widest text-white mb-2">Multi-Signature Access Control</h4>
                <p className="text-sm font-mono uppercase tracking-wider text-white/50 leading-relaxed">
                  All critical module functions require validation signatures from both system oracles and the client wallet. Single point of failure is mathematically eliminated.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-xl mt-1 text-teal-400">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-light uppercase tracking-widest text-white mb-2">Live Compliance Auditing</h4>
                <p className="text-sm font-mono uppercase tracking-wider text-white/50 leading-relaxed">
                  Integrated KYB triggers verify payee credentials prior to transaction finality. Non-compliant wallets are automatically rejected by standard on-chain rules.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right panel: Live compliance output board */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative rounded-2xl bg-white/[0.01] border border-white/10 p-8 overflow-hidden shadow-2xl font-mono text-xs uppercase"
          >
            <CyberBorder />
            <CornerPlus />

            <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
              <span className="text-white/60 tracking-widest">// DEPLOYED_CONTRACTS_STATUS</span>
              <span className="text-cyan-400 font-semibold tracking-widest">OK // ACTIVE</span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-white/40">SOROBAN_CONTRACT_ID</span>
                <span className="text-white tracking-widest">CD8FA92...104B</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-white/40">COMPLIANCE_TIER_COMPATIBILITY</span>
                <span className="text-cyan-400 tracking-widest">SEP-31 // SEP-24</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-white/40">VAULT_ENCRYPTION</span>
                <span className="text-white tracking-widest">ED25519 // COMPAT</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-white/40">TRANSACTION_LATENCY</span>
                <span className="text-cyan-400 tracking-widest">3.5S - 5.0S</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-white/40">SYSTEM_COMPLIANCE_STATE</span>
                <span className="text-teal-400 tracking-widest">STATE_SECURE</span>
              </div>
            </div>

            <div className="mt-8 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2 text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="tracking-widest">AUDIT_LOG // DEPLOYED_CONTRACTS</span>
              </div>
              <div className="text-[10px] text-white/40 leading-relaxed space-y-1">
                <div>[13:51:02] CONTRACT_VERIFIED: SOROBAN_WASM_SHASUM_MATCH</div>
                <div>[13:51:03] ORACLE_UPDATE: JURISDICTION_HASH_SYNCED</div>
                <div>[13:51:04] ESCROW_STATE: READY_FOR_INCOMING_TX</div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* SECTION 5: HIGH-TECH CTA (INITIALIZE CORE RAIL) */}
      <section className="py-40 relative px-6 md:px-12 flex flex-col items-center justify-center text-center">
        <TechGrid />
        
        {/* Glow behind CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl border border-white/10 rounded-[2rem] bg-white/[0.01] backdrop-blur-md p-10 md:p-16 overflow-hidden shadow-2xl"
        >
          <CyberBorder />
          <CornerPlus />

          <span className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-400 mb-6 inline-block">
            Get Started
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light uppercase tracking-[0.2em] text-white mb-6 leading-tight">
            INITIALIZE<br />THE CONTROL PLANE
          </h2>
          <p className="text-sm font-mono uppercase tracking-[0.15em] text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
            Run compliance-backed, modular transaction pipelines. Deploy in less than two minutes on Stellar Testnet.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/app" className="group py-4 px-8 rounded-full btn-liquid-glass bg-white/5 border border-white/15 text-white font-mono text-sm font-semibold uppercase tracking-[0.2em] transition-all hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] w-full sm:w-auto">
              ENTER COMMANDER COMMANDS
            </Link>
            <Link href="/docs" className="py-4 px-8 rounded-full border border-white/10 hover:bg-white/5 text-white font-mono text-xs uppercase tracking-[0.2em] transition-all w-full sm:w-auto">
              READ DOCUMENTATION
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* SECTION 6: VENGEANCE CONSOLE FOOTER */}
      <footer className="bg-black/80 border-t border-white/10 relative px-6 md:px-12 py-16">
        <TechGrid />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Logo & Console status */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                <span className="text-black font-black text-sm">N</span>
              </div>
              <span className="text-white font-light text-xl tracking-[0.2em] uppercase">NovaX</span>
            </div>
            
            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl font-mono text-[10px] text-white/40 space-y-1.5 uppercase tracking-wider">
              <div className="flex justify-between">
                <span>SYSTEM_KERNEL:</span>
                <span className="text-cyan-400">V1.2.0-STABLE</span>
              </div>
              <div className="flex justify-between">
                <span>NETWORK_STATE:</span>
                <span className="text-teal-400">STELLAR_TESTNET_OK</span>
              </div>
              <div className="flex justify-between">
                <span>SECTOR_COORDS:</span>
                <span>[45.32, 99.12]</span>
              </div>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h5 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">// PRODUCT</h5>
              <ul className="space-y-2 font-mono text-[11px] uppercase tracking-widest">
                <li><Link href="#product" className="text-white/40 hover:text-cyan-400 transition-colors">ARCHITECT</Link></li>
                <li><Link href="#how-it-works" className="text-white/40 hover:text-cyan-400 transition-colors">SANDBOX</Link></li>
                <li><Link href="#workspaces" className="text-white/40 hover:text-cyan-400 transition-colors">WORKSPACES</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">// RESOURCES</h5>
              <ul className="space-y-2 font-mono text-[11px] uppercase tracking-widest">
                <li><Link href="/docs" className="text-white/40 hover:text-cyan-400 transition-colors">DOCS</Link></li>
                <li><a href="#" className="text-white/40 hover:text-cyan-400 transition-colors">STELLAR SDK</a></li>
                <li><a href="#" className="text-white/40 hover:text-cyan-400 transition-colors">SOROBAN VM</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">// SECTORS</h5>
              <ul className="space-y-2 font-mono text-[11px] uppercase tracking-widest">
                <li><Link href="/app" className="text-white/40 hover:text-cyan-400 transition-colors">COMMAND CENTER</Link></li>
                <li><Link href="/auth/sign-in" className="text-white/40 hover:text-cyan-400 transition-colors">AUTH_NODE_LOGIN</Link></li>
                <li><Link href="/auth/sign-up" className="text-white/40 hover:text-cyan-400 transition-colors">CREATE_IDENT_NODE</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">// COMPLIANCE</h5>
              <ul className="space-y-2 font-mono text-[11px] uppercase tracking-widest">
                <li><a href="#" className="text-white/40 hover:text-cyan-400 transition-colors">TERMS OF EXEC</a></li>
                <li><a href="#" className="text-white/40 hover:text-cyan-400 transition-colors">PRIVACY POLICY</a></li>
                <li><a href="#" className="text-white/40 hover:text-cyan-400 transition-colors">KYB ORACLES</a></li>
              </ul>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[9px] text-white/20 uppercase tracking-widest">
          <div>© {new Date().getFullYear()} NOVAX // CORE FINANCIAL OS PROTOCOL. ALL RIGHTS RESERVED.</div>
          <div>POWERED BY STELLAR NETWORK & SOROBAN SMART CONTRACT VM.</div>
        </div>
      </footer>

    </main>
  );
}
