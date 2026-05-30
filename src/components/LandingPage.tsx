import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  Handshake,
  Megaphone,
  Headphones,
  Wallet,
  BarChart3,
  Bot,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Database,
  Plug,
  Lock,
  Activity,
  ChevronRight,
  Play,
  Users,
  TrendingUp,
  Check,
  Sparkle,
  Calendar,
  AlertTriangle,
  Layers,
  Search,
  MessageSquare,
  DollarSign
} from 'lucide-react';
import { AIAgent } from '../types';

interface LandingPageProps {
  onLaunchConsole: (initialGoalPrompt?: string) => void;
  agents: AIAgent[];
}

export default function LandingPage({ onLaunchConsole, agents }: LandingPageProps) {
  const [teaserGoal, setTeaserGoal] = useState("Increase sales by 30% in the next 30 days.");
  const [activeTeaserTab, setActiveTeaserTab] = useState<'autopilot' | 'assisted' | 'manual'>('autopilot');

  // Mini-dialogue chat list for hero overlap
  const heroChat = [
    {
      sender: "Marketing Agent",
      time: "10:24 AM",
      text: "Campaign is live for our new bundle offer. Early engagement looks strong.",
      avatarBg: "bg-purple-100",
      avatarColor: "text-purple-600",
      icon: <Megaphone className="w-3 h-3" />
    },
    {
      sender: "Sales Agent",
      time: "10:25 AM",
      text: "Great! I'm increasing outreach to warm leads.",
      avatarBg: "bg-emerald-100",
      avatarColor: "text-emerald-600",
      icon: <Handshake className="w-3 h-3" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFF] relative font-sans text-[#0F172A] leading-normal antialiased overflow-x-hidden">
      
      {/* ⚠️ Soft Light Futuristic SaaS Background Orbs */}
      <div className="absolute top-[5%] left-[5%] w-[400px] h-[400px] bg-sky-200/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-[12%] right-[10%] w-[450px] h-[450px] bg-purple-200/20 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-[40%] left-[25%] w-[550px] h-[550px] bg-indigo-100/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[5%] w-[480px] h-[480px] bg-blue-100/25 rounded-full blur-[90px] pointer-events-none" />

      {/* Subtle modern abstract grid lines to match the high-end look of the image */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_15%,#000_70%,transparent_100%)] opacity-[0.8] pointer-events-none" />

      {/* 1. TOP NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/75 backdrop-blur-md border-b border-slate-200/80 h-[72px] flex items-center justify-between px-6 sm:px-8 max-w-7xl mx-auto w-full select-none">
        
        {/* Left Side: Dynamic connected neural dot logo */}
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 flex-none">
            <svg viewBox="0 0 40 40" className="w-full h-full">
              {/* Thin Connection Lines */}
              <line x1="12" y1="12" x2="28" y2="12" stroke="#4285F4" strokeWidth="1.5" strokeOpacity="0.4" />
              <line x1="12" y1="12" x2="20" y2="28" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
              <line x1="28" y1="12" x2="28" y2="28" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
              <line x1="28" y1="28" x2="12" y2="28" stroke="#4285F4" strokeWidth="1.5" strokeOpacity="0.4" />
              <line x1="12" y1="28" x2="12" y2="12" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
              <line x1="20" y1="28" x2="28" y2="12" stroke="#06B6D4" strokeWidth="1.5" strokeOpacity="0.4" />

              {/* Neural Node Dots */}
              <circle cx="12" cy="12" r="3.5" fill="#4285F4" />
              <circle cx="28" cy="12" r="3.5" fill="#7C3AED" />
              <circle cx="20" cy="28" r="4.5" fill="#3B82F6" className="animate-pulse" />
              <circle cx="28" cy="28" r="3" fill="#06B6D4" />
              <circle cx="12" cy="28" r="3.5" fill="#818CF8" />
            </svg>
          </div>
          <div>
            <div className="font-extrabold text-[#0F172A] text-lg tracking-tight leading-none">Neurova</div>
            <span className="text-[10px] font-bold text-slate-400 block tracking-widest font-mono uppercase mt-0.5">Business Operator</span>
          </div>
        </div>

        {/* Center: Clean list nav links */}
        <div className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#475569]">
          <a href="#product" className="hover:text-slate-900 transition-colors">Product</a>
          <a href="#agents" className="hover:text-slate-900 transition-colors">Agents</a>
          <a href="#autopilot" className="hover:text-slate-900 transition-colors">Autopilot</a>
          <a href="#dashboard" className="hover:text-slate-900 transition-colors">Dashboard</a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          <a href="#docs" className="hover:text-slate-900 transition-colors">Docs</a>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          <button 
            type="button" 
            onClick={() => onLaunchConsole()}
            className="px-4 py-2 border border-slate-250 text-[#475569] hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          >
            Sign In
          </button>
          
          <button
            type="button"
            onClick={() => onLaunchConsole()}
            className="px-5 py-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm shadow-blue-500/10 hover:shadow-blue-500/20 transition-all cursor-pointer flex items-center gap-1"
          >
            Launch Dashboard
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-6 pt-12 sm:pt-16 pb-24" id="product">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          
          {/* Left Column: Direct Action & Headline */}
          <div className="lg:col-span-6 space-y-6 lg:pt-8 text-left">
            
            {/* Small Pill Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#475569] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>Powered by AI Agent Stack</span>
            </div>

            {/* Title Block */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1] font-sans">
              Your AI Workforce.<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">Running Your Business 24/7.</span>
            </h1>

            {/* Description */}
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl">
              Assign goals, not tasks. Neurova AI Agents plan, sell, negotiate, support customers, analyze revenue, and execute business operations automatically.
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onLaunchConsole()}
                className="px-6 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-500/10 hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
              >
                Start Autopilot
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onLaunchConsole()}
                className="px-6 py-3.5 bg-white border border-slate-250 text-slate-700 hover:text-slate-900 rounded-xl text-sm font-semibold shadow-xs hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center border border-indigo-100">
                  <Play className="w-2.5 h-2.5 text-[#2563EB] fill-[#2563EB]" />
                </div>
                <span>Watch Live Demo</span>
              </button>
            </div>
          </div>

          {/* Right Column: High-End Overlapping UI Dashboard Pieces (Pixel perfect matching ref) */}
          <div className="lg:col-span-6 relative h-[560px] sm:h-[620px] max-w-md sm:max-w-xl mx-auto w-full">
            
            {/* CARD 1: Current Goal Card (Overlaps left-top) */}
            <div className="absolute top-2 left-2 sm:left-4 w-[280px] sm:w-[320px] bg-white border border-slate-150 rounded-[24px] p-5 shadow-lg shadow-slate-900/5 z-20">
              <div className="flex items-center gap-2 text-[10px] uppercase font-black tracking-wider text-[#2563EB] font-mono">
                <Sparkle className="w-3.5 h-3.5" />
                <span>Current Goal</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mt-2 leading-snug">
                Increase monthly revenue by 30%
              </h3>
              
              <div className="mt-4 space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-500">
                  <span>Progress</span>
                  <span className="font-mono text-[#2563EB]">72%</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2563EB] rounded-full" style={{ width: '72%' }} />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <div>Target: $390K / $540K</div>
                <div>Due: May 31, 2026</div>
              </div>
            </div>

            {/* CARD 2: Agent Activity Card (Overlaps right-top-center) */}
            <div className="absolute top-4 right-2 sm:right-4 w-[250px] sm:w-[270px] bg-white border border-slate-150 rounded-[24px] p-5 shadow-lg shadow-slate-900/5 z-10 font-sans">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">Agent Activity</span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live</span>
                </span>
              </div>

              {/* Connected workforce activities */}
              <div className="mt-3.5 space-y-3">
                {[
                  { name: "CEO Agent", status: "Strategizing", color: "text-emerald-600 bg-emerald-50/50", icon: <Brain className="w-3 h-3 text-emerald-600" /> },
                  { name: "Sales Agent", status: "Outreach", color: "text-blue-600 bg-blue-50/50", icon: <Handshake className="w-3 h-3 text-blue-600" /> },
                  { name: "Marketing Agent", status: "Campaign Live", color: "text-purple-600 bg-purple-50/50", icon: <Megaphone className="w-3 h-3 text-purple-600" /> },
                  { name: "Finance Agent", status: "Analyzing", color: "text-amber-600 bg-amber-50/50", icon: <Wallet className="w-3 h-3 text-amber-600" /> },
                  { name: "Support Agent", status: "Resolving", color: "text-cyan-600 bg-cyan-50/50", icon: <Headphones className="w-3 h-3 text-cyan-600" /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded bg-slate-50 border border-slate-100">
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold text-[#475569]">{item.name}</span>
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded leading-none ${item.color}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div 
                onClick={() => onLaunchConsole()}
                className="mt-4 pt-2 border-t border-slate-100 text-center text-[10px] font-extrabold text-[#2563EB] hover:underline cursor-pointer"
              >
                View all activity &rarr;
              </div>
            </div>

            {/* CARD 3: Revenue Card (Floating center-left) */}
            <div className="absolute top-[175px] sm:top-[185px] left-0 sm:left-2 w-[240px] bg-white border border-slate-150 rounded-[24px] p-5 shadow-lg shadow-slate-900/5 z-30">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-mono">Revenue This Month</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-[#0F172A] tracking-tight">$412,580</span>
                <span className="text-[10px] text-emerald-600 font-extrabold flex items-center">&uarr; 18.6%</span>
              </div>
              <p className="text-[9px] text-slate-400 mt-0.5">vs last month</p>
              
              {/* Soft mini line sparkline */}
              <div className="h-10 mt-3 flex items-end">
                <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible">
                  <path
                    d="M 0 25 Q 15 12 30 18 T 60 8 T 90 2"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Glowing end point */}
                  <circle cx="90" cy="2" r="3" fill="#2563EB" />
                </svg>
              </div>
              <div className="flex justify-between text-[8px] font-bold text-slate-400 font-mono mt-1">
                <span>Apr 1</span>
                <span>Apr 15</span>
                <span>Apr 30</span>
              </div>
            </div>

            {/* CARD 4: Approval Required Block (Center-Right layout) */}
            <div className="absolute top-[315px] sm:top-[330px] right-0 sm:right-2 w-[260px] bg-white border border-slate-150 rounded-[24px] p-5 shadow-lg shadow-slate-900/8 z-20">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-3">
                <span className="text-xs font-bold text-slate-800">Approval Required</span>
                <span className="h-4.5 w-4.5 bg-rose-500 rounded-full text-white font-mono text-[9px] font-bold flex items-center justify-center animate-pulse">2</span>
              </div>

              {/* Approval Items */}
              <div className="space-y-3">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex justify-between font-mono text-[9px]">
                    <span className="font-extrabold text-[#475569]">New Campaign Budget</span>
                    <span className="font-black text-slate-800">$12,500</span>
                  </div>
                  <p className="text-[9px] text-slate-400 font-sans">Marketing Agent</p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex justify-between font-mono text-[9px]">
                    <span className="font-extrabold text-[#475569]">Discount Approval</span>
                    <span className="font-black text-rose-600">15% discount</span>
                  </div>
                  <p className="text-[9px] text-slate-400 font-sans">Sales Agent (Acme Corp)</p>
                </div>
              </div>

              <div 
                onClick={() => onLaunchConsole()}
                className="mt-3 text-center text-[10px] font-extrabold text-[#2563EB] hover:underline cursor-pointer"
              >
                Review Approvals &rarr;
              </div>
            </div>

            {/* CARD 5: Agent Collaboration (Floating bottom over centered cards) */}
            <div className="absolute bottom-2 left-6 right-6 bg-white border border-slate-150 rounded-[24px] p-5 shadow-lg z-40 max-w-[420px] mx-auto font-sans">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                <span className="text-xs font-extrabold text-slate-800">Agent Collaboration</span>
                <span className="text-[9px] font-bold text-slate-400 font-mono"># go-to-market-plan</span>
              </div>

              <div className="space-y-3">
                {heroChat.map((chat, i) => (
                  <div key={i} className="flex gap-2.5 items-start">
                    <div className={`p-1.5 rounded-lg shrink-0 ${chat.avatarBg} ${chat.avatarColor}`}>
                      {chat.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-800 block truncate">{chat.sender}</span>
                        <span className="text-[8px] text-slate-400 font-mono">{chat.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-medium leading-normal bg-slate-50/55 p-2 rounded-lg border border-slate-100/60 mt-0.5">
                        {chat.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <input
                  type="text"
                  placeholder="Message agents..."
                  disabled
                  className="bg-slate-50 border border-slate-200 text-[10px] py-1.5 px-3 rounded-lg text-slate-400 flex-1 placeholder:text-slate-400/80 focus:outline-hidden"
                />
                <button type="button" disabled className="ml-2 p-1.5 bg-slate-100 rounded-lg text-slate-300">
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. PROBLEM SECTION */}
      <section className="relative bg-white border-y border-slate-200/80 py-20 z-10" id="product">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Central Text Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Business tools are passive. Your business needs an operator.
            </h2>
          </div>

          {/* Cards Flex Grid Grid with 4 blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Too Many Tools",
                desc: "Disconnected apps and data create chaos and duplication.",
                icon: <Layers className="w-5 h-5 text-[#2563EB]" />,
                iconBg: "bg-blue-50",
                iconColor: "text-blue-600"
              },
              {
                title: "Manual Operations",
                desc: "Repetitive tasks drain time and limit growth.",
                icon: <Activity className="w-5 h-5 text-purple-600" />,
                iconBg: "bg-purple-50",
                iconColor: "text-purple-600"
              },
              {
                title: "Slow Decisions",
                desc: "Lack of real-time insights delays critical actions.",
                icon: <ClockIcon className="w-5 h-5 text-amber-600" />,
                iconBg: "bg-amber-50",
                iconColor: "text-amber-600"
              },
              {
                title: "Missed Opportunities",
                desc: "Leads slip, revenue leaks, and potential goes unrealized.",
                icon: <TrendingUp className="w-5 h-5 text-emerald-600" />,
                iconBg: "bg-emerald-50",
                iconColor: "text-emerald-600"
              }
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 bg-white border border-slate-150 rounded-[24px] shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-all duration-300 group hover:border-[#2563EB]/45 cursor-pointer"
              >
                <div className={`p-3 rounded-xl ${card.iconBg} ${card.iconColor} group-hover:scale-105 transition-transform`}>
                  {card.icon}
                </div>
                <h3 className="text-base font-bold text-[#0F172A] font-sans">{card.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">{card.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. SOLUTION SECTION */}
      <section className="relative py-24 z-10" id="autopilot">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Central Title */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Meet your AI Business Operator.
            </h2>
            <p className="text-slate-500 mt-3 text-sm sm:text-base leading-relaxed">
              A multi-agent AI system that plans, executes, and grows your business.
            </p>
          </div>

          {/* 2x3 Feature Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Goal-Based Autopilot",
                desc: "Set outcomes. Agents create strategies and execute.",
                icon: <Sparkle className="w-5 h-5" />,
                color: "bg-blue-500 text-white"
              },
              {
                title: "Multi-Agent Collaboration",
                desc: "Specialized agents work together like a high-performing team.",
                icon: <Users className="w-5 h-5" />,
                color: "bg-purple-500 text-white"
              },
              {
                title: "Human Approval Layer",
                desc: "You stay in control. Approve what matters, skip the noise.",
                icon: <ShieldCheck className="w-5 h-5" />,
                color: "bg-emerald-500 text-white"
              },
              {
                title: "Business Memory",
                desc: "Remembers context, decisions, and customer interactions.",
                icon: <Database className="w-5 h-5" />,
                color: "bg-sky-500 text-white"
              },
              {
                title: "Live Execution Timeline",
                desc: "Track every action in real time with full transparency.",
                icon: <Activity className="w-5 h-5" />,
                color: "bg-indigo-500 text-white"
              },
              {
                title: "Revenue Intelligence",
                desc: "AI analyzes performance and recommends next best actions.",
                icon: <BarChart3 className="w-5 h-5" />,
                color: "bg-teal-500 text-white"
              }
            ].map((feat, i) => (
              <div
                key={i}
                className="p-6 bg-white border border-slate-150 rounded-[28px] shadow-xs flex items-start gap-4 transition-all duration-300 hover:border-slate-300"
              >
                <div className={`p-3 rounded-2xl shrink-0 ${feat.color}`}>
                  {feat.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-[15px] font-bold text-[#0F172A]">{feat.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. AGENT SHOWCASE SECTION */}
      <section className="relative py-24 bg-white border-y border-slate-200/80 z-10 text-left" id="agents">
        <div className="max-w-7xl mx-auto px-6-custom">
          
          {/* Centered Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 px-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Six AI agents. One autonomous business team.
            </h2>
          </div>

          {/* Clean row or responsive grid */}
          <div className="px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {[
              {
                title: "CEO Agent",
                avatar: "Astra",
                icon: <Brain className="w-5 h-5" />,
                color: "bg-indigo-50 border-indigo-150 text-indigo-700",
                badge: "Online",
                badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
                bullets: ["Sets strategy & goals", "Aligns agent execution", "Monitors performance"]
              },
              {
                title: "Sales Agent",
                avatar: "Vektor",
                icon: <Handshake className="w-5 h-5" />,
                color: "bg-emerald-50 border-emerald-150 text-emerald-700",
                badge: "Active",
                badgeColor: "bg-blue-50 text-blue-700 border-blue-100",
                bullets: ["Finds & engages leads", "Negotiates & closes", "Manages pipeline"]
              },
              {
                title: "Marketing Agent",
                avatar: "Beacon",
                icon: <Megaphone className="w-5 h-5" />,
                color: "bg-rose-50 border-rose-150 text-rose-700",
                badge: "Running",
                badgeColor: "bg-purple-50 text-purple-700 border-purple-100",
                bullets: ["Builds campaigns", "Manages channels", "Generates demand"]
              },
              {
                title: "Support Agent",
                avatar: "Solv",
                icon: <Headphones className="w-5 h-5" />,
                color: "bg-cyan-50 border-cyan-150 text-cyan-700",
                badge: "Online",
                badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
                bullets: ["Resolves issues", "Automates responses", "Improves CSAT"]
              },
              {
                title: "Finance Agent",
                avatar: "Ledger",
                icon: <Wallet className="w-5 h-5" />,
                color: "bg-amber-50 border-amber-150 text-amber-700",
                badge: "Analyzing",
                badgeColor: "bg-amber-50 text-amber-700 border-amber-100",
                bullets: ["Tracks rev & costs", "Forecasts & reports", "Ensures compliance"]
              },
              {
                title: "Analyst Agent",
                avatar: "Kortex",
                icon: <BarChart3 className="w-5 h-5" />,
                color: "bg-slate-50 border-slate-200 text-slate-700",
                badge: "Insights",
                badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-100",
                bullets: ["Analyzes data", "Finds opportunities", "Delivers insights"]
              }
            ].map((agent, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/90 rounded-[24px] p-5 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#2563EB]/25 transition-all w-full"
              >
                <div>
                  {/* Icon & Badge Row */}
                  <div className="flex justify-between items-center mb-4">
                    <div className={`p-2 rounded-xl border ${agent.color}`}>
                      {agent.icon}
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border leading-none ${agent.badgeColor}`}>
                      {agent.badge}
                    </span>
                  </div>

                  {/* Title & Underline role details */}
                  <h3 className="text-[15px] font-bold text-slate-800 leading-none">{agent.title}</h3>
                  <span className="text-[11px] text-slate-500 font-medium block mt-1">@{agent.avatar}</span>

                  {/* Capability Bullets */}
                  <div className="pt-3.5 mt-3.5 border-t border-slate-150 space-y-2">
                    {agent.bullets.map((bullet, idx) => (
                      <p key={idx} className="text-[10.5px] text-slate-500 leading-tight font-medium flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span className="truncate">{bullet}</span>
                      </p>
                    ))}
                  </div>
                </div>
                
                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[8px] font-bold text-slate-400 font-mono">
                  <span>96.4% Precision</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. AUTOPILOT DEMO SECTION */}
      <section className="relative py-24 z-10" id="dashboard">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Main Title Left alignment */}
          <div className="text-left mb-12">
            <h2 className="text-3xl sm:text-[36px] font-bold text-[#0F172A] tracking-tight">
              Give a goal. Let the agents execute.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT CARD: Strategy compiler formulation */}
            <div className="lg:col-span-4 bg-white border border-slate-150 rounded-[32px] p-6 shadow-sm space-y-6">
              
              {/* Goal text-input mockup */}
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block">Your Goal</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={teaserGoal}
                    onChange={(e) => setTeaserGoal(e.target.value)}
                    placeholder="Describe your desired business outcome..."
                    className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 bg-slate-50 focus:outline-hidden"
                  />
                  <button type="button" className="p-2.5 bg-[#2563EB] text-white rounded-xl shadow-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Strategy points list */}
              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block">Generated Strategy</span>
                
                <div className="space-y-2.5">
                  {[
                    { num: "1", text: "Analyze current sales performance and identify key trends", status: "Completed", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                    { num: "2", text: "Identify high-margin products and best customer segments", status: "Completed", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                    { num: "3", text: "Create and launch targeted marketing campaign", status: "In Progress", color: "bg-indigo-50 text-indigo-700 border-indigo-100 font-bold" },
                    { num: "4", text: "Contact and nurture qualified leads automatically", status: "Pending", color: "bg-slate-50 text-slate-400 border-slate-150" },
                    { num: "5", text: "Monitor conversion, optimize outreach and offers", status: "Pending", color: "bg-slate-50 text-slate-400 border-slate-150" },
                    { num: "6", text: "Generate daily performance report and insights", status: "Pending", color: "bg-slate-50 text-slate-400 border-slate-150" }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-2.5 items-start p-2.5 rounded-xl border border-slate-100 bg-slate-50/20">
                      <div className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-mono font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {step.num}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-slate-600 leading-tight font-medium font-mono">{step.text}</p>
                      </div>
                      <span className={`text-[8.5px] font-black uppercase font-mono px-1.5 py-0.5 rounded border leading-none shrink-0 ${step.color}`}>
                        {step.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mode button switches bottom selector panel */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block">Operator Mode</span>
                
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
                  {['manual', 'assisted', 'autopilot'].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setActiveTeaserTab(mode as any)}
                      className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all text-center select-none cursor-pointer ${
                        activeTeaserTab === mode
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white'
                          : 'text-[#475569] hover:bg-slate-50'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT CARD: Complete dashboard snapshot simulator */}
            <div className="lg:col-span-8 bg-white border border-slate-150 rounded-[32px] p-6 shadow-sm space-y-6">
              
              {/* Header stats section */}
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-slate-800">Business Overview</span>
                <span className="text-[10px] text-slate-400 font-mono">Apr 1 - Apr 30, 2026</span>
              </div>

              {/* Primary KPI Blocks */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Revenue", val: "$412,580", growth: "+18.6%" },
                  { label: "New Customers", val: "248", growth: "+24.3%" },
                  { label: "Conversion Rate", val: "7.42%", growth: "+12.1%" },
                  { label: "Avg. Deal Size", val: "$1,662", growth: "+9.8%" }
                ].map((kpi, i) => (
                  <div key={i} className="p-3.5 bg-slate-50/50 border border-slate-150 rounded-2xl">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">{kpi.label}</span>
                    <div className="text-base sm:text-lg font-black text-slate-800 mt-1 leading-none">{kpi.val}</div>
                    <span className="text-[9px] text-emerald-600 font-bold block mt-1">&uarr; {kpi.growth}</span>
                  </div>
                ))}
              </div>

              {/* Side Charts Area representation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Chart 1 */}
                <div className="p-4 bg-slate-50/30 border border-slate-150 rounded-2xl space-y-3">
                  <div className="flex justify-between items-baseline text-[10px] font-mono text-slate-400 border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-500">Revenue Over Time</span>
                    <span className="text-[#2563EB] font-bold">$412,580</span>
                  </div>
                  <div className="h-28 w-full bg-white/50 border border-slate-100 p-2 rounded flex items-end">
                    <svg viewBox="0 0 200 80" className="w-full h-full overflow-visible">
                      <polyline
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="2.5"
                        points="5,60 30,58 60,63 90,40 120,44 150,22 180,18"
                        strokeLinecap="round"
                      />
                      <circle cx="180" cy="18" r="3.5" fill="#2563EB" />
                    </svg>
                  </div>
                  <div className="flex justify-between text-[8px] font-bold text-slate-400 font-mono">
                    <span>Apr 1</span>
                    <span>Apr 10</span>
                    <span>Apr 30</span>
                  </div>
                </div>

                {/* Chart 2 */}
                <div className="p-4 bg-slate-50/30 border border-slate-150 rounded-2xl space-y-3">
                  <div className="flex justify-between items-baseline text-[10px] font-mono text-slate-400 border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-500">Conversion Rate</span>
                    <span className="text-[#7C3AED] font-bold">7.42%</span>
                  </div>
                  <div className="h-28 w-full bg-white/50 border border-slate-100 p-2 rounded flex items-end">
                    <svg viewBox="0 0 200 80" className="w-full h-full overflow-visible">
                      <polyline
                        fill="none"
                        stroke="#7C3AED"
                        strokeWidth="2.5"
                        points="5,55 30,50 60,65 90,48 120,38 150,42 180,28"
                        strokeLinecap="round"
                      />
                      <circle cx="180" cy="28" r="3.5" fill="#7C3AED" />
                    </svg>
                  </div>
                  <div className="flex justify-between text-[8px] font-bold text-slate-400 font-mono">
                    <span>Apr 1</span>
                    <span>Apr 10</span>
                    <span>Apr 30</span>
                  </div>
                </div>

              </div>

              {/* Bottom campaign table & Insight popup */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                
                {/* Left table column */}
                <div className="md:col-span-7 space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#0F172A] font-mono block">Top Performing Campaigns</span>
                  
                  <div className="overflow-hidden border border-slate-150 rounded-xl">
                    <table className="w-full text-left font-mono text-[10px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                          <th className="p-2.5">Campaign Name</th>
                          <th className="p-2.5 text-right">Revenue</th>
                          <th className="p-2.5 text-right">Conversion</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[#475569] font-medium font-mono">
                        <tr>
                          <td className="p-2.5 text-[#0F172A] font-semibold">Spring Bundle Campaign</td>
                          <td className="p-2.5 text-right">$128,430</td>
                          <td className="p-2.5 text-right font-bold text-emerald-600">8.91%</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 text-[#0F172A] font-semibold">Email Nurture Series</td>
                          <td className="p-2.5 text-right">$86,210</td>
                          <td className="p-2.5 text-right font-bold text-slate-600">6.73%</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 text-[#0F172A] font-semibold">Webinar Outreach</td>
                          <td className="p-2.5 text-right">$63,540</td>
                          <td className="p-2.5 text-right font-bold text-slate-600">7.12%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div 
                    onClick={() => onLaunchConsole()}
                    className="text-[10px] font-bold text-[#2563EB] hover:underline block pt-1 select-none cursor-pointer"
                  >
                    View all campaigns &rarr;
                  </div>
                </div>

                {/* Right advisor column */}
                <div className="md:col-span-5 p-4 bg-indigo-50/40 border border-indigo-100 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[#7C3AED] uppercase font-mono tracking-wider mb-2">
                      <Sparkles className="w-3 h-3 text-[#7C3AED] animate-pulse" />
                      <span>AI Insight</span>
                    </span>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans font-medium">
                      "Sales increased 18% after the bundle campaign. Recommended next action: increase follow-up frequency for warm leads."
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchConsole("Increase follow-up frequency to retail leads")}
                    className="mt-4 w-full py-2 bg-white border border-slate-205 text-slate-700 hover:text-[#2563EB] font-bold text-[10px] rounded-lg transition-all shadow-xs flex items-center justify-center gap-1 select-none cursor-pointer"
                  >
                    <span>View Details</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 7. FINAL CTA SECTION */}
      <section className="relative py-28 px-6 text-center z-10" id="docs">
        <div className="max-w-4xl mx-auto p-12 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white rounded-[32px] shadow-lg shadow-blue-500/10 relative overflow-hidden">
          
          {/* Accent light balls */}
          <div className="absolute top-[-30px] right-[-30px] w-44 h-44 bg-white/5 rounded-full blur-xl" />
          <div className="absolute bottom-[-50px] left-[-50px] w-52 h-52 bg-white/5 rounded-full blur-2xl" />

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Stop managing tasks. Start assigning outcomes.
          </h2>
          
          <button
            type="button"
            onClick={() => onLaunchConsole()}
            className="mt-8 px-8 py-4 bg-white hover:bg-slate-50 text-[#2563EB] font-extrabold text-[#0f172a] rounded-xl shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer inline-flex items-center gap-2"
          >
            <span>Launch Business Autopilot</span>
            <ArrowRight className="w-4 h-4 text-[#2563EB]" />
          </button>

          <p className="text-xs text-blue-100/90 mt-4 leading-none select-none font-medium">
            No credit card required. Get started in minutes.
          </p>
        </div>
      </section>

      {/* Brand Footer */}
      <footer className="max-w-7xl mx-auto border-t border-slate-200/80 py-10 px-6 sm:px-8 flex flex-col sm:flex-row justify-between items-center text-slate-400 font-sans text-xs gap-4 z-10 relative">
        <div className="flex items-center gap-2.5 select-none opacity-80">
          <svg viewBox="0 0 40 40" className="w-6 h-6">
            <line x1="12" y1="12" x2="28" y2="12" stroke="#4285F4" strokeWidth="1.5" strokeOpacity="0.4" />
            <line x1="12" y1="12" x2="20" y2="28" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
            <line x1="28" y1="12" x2="28" y2="28" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.4" />
            <line x1="28" y1="28" x2="12" y2="28" stroke="#4285F4" strokeWidth="1.5" strokeOpacity="0.4" />
            <circle cx="12" cy="12" r="3.5" fill="#4285F4" />
            <circle cx="28" cy="12" r="3.5" fill="#7C3AED" />
            <circle cx="20" cy="28" r="4.5" fill="#3B82F6" />
          </svg>
          <span className="font-extrabold text-[#0F172A] tracking-tight">Neurova</span>
        </div>
        <div className="flex gap-6 font-medium text-[#475569]">
          <a href="#product" className="hover:text-slate-800">Security Gate</a>
          <a href="#agents" className="hover:text-slate-800">Privacy Policy</a>
          <a href="#docs" className="hover:text-slate-800">Terms of Service</a>
        </div>
        <div>
          &copy; 2026 Neurova Business Operator Inc. Built for GCP AI Stack.
        </div>
      </footer>

    </div>
  );
}

// Inline fallback utilities for rendering properly
function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      className={props.className}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
