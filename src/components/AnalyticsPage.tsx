import { useState } from 'react';
import { BarChart3, TrendingUp, Users, Clock, Bot, Sparkles, RefreshCw } from 'lucide-react';

export default function AnalyticsPage() {
  const [activeChart, setActiveChart] = useState<'revenue' | 'conversion'>('revenue');

  // Revenue chart path points
  const revenuePoints = "15,220 120,180 230,195 340,110 450,140 560,45 670,30";
  const revenueTrendBefore = "15,240 120,225 230,230 340,210 450,220 560,205 670,190";

  return (
    <div className="space-y-6">
      {/* Header Profile */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Operational Intelligence &amp; Analytics</h2>
          <p className="text-xs text-slate-500 mt-1">Review comparative revenue progression, audience conversions, and AI workforce latency graphs.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveChart(activeChart === 'revenue' ? 'conversion' : 'revenue')}
            className="px-3.5 py-1.5 bg-white border border-slate-200 text-slate-600 font-semibold text-xs rounded-xl hover:bg-slate-50 cursor-pointer flex items-center gap-1.5 select-none"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-reverse" />
            <span>Cycle Graph View</span>
          </button>
        </div>
      </div>

      {/* Analytics Mini Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Card */}
        <div className="lg:col-span-2 p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-6 flex flex-col justify-between">
          <div className="flex justify-between items-start border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                {activeChart === 'revenue' ? "Monthly Revenue Performance (IDR)" : "Checkout Cohort Conversions (%)"}
              </h3>
              <p className="text-slate-500 text-[11px] mt-0.5">Comparing previous manual workflow against Mahasi AI active autopilot.</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="flex items-center gap-1.5 font-bold text-slate-400">
                <span className="h-2 w-2 rounded-full bg-slate-350" /> Previous Manual
              </span>
              <span className="flex items-center gap-1.5 font-bold text-indigo-500">
                <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" /> Mahasi AI
              </span>
            </div>
          </div>

          {/* SVG Canvas rendering charts */}
          <div className="relative h-64 w-full bg-slate-50/50 rounded-2xl border border-slate-100/80 p-4">
            <svg viewBox="0 0 700 250" className="w-full h-full" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="700" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="110" x2="700" y2="110" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="170" x2="700" y2="170" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />

              {activeChart === 'revenue' ? (
                <>
                  {/* Previous manual line */}
                  <polyline fill="none" stroke="#cbd5e1" strokeWidth="2.5" points={revenueTrendBefore} />

                  {/* Active Autopilot curve line */}
                  <polyline fill="none" stroke="#4f46e5" strokeWidth="4.5" points={revenuePoints} strokeLinecap="round" strokeLinejoin="round" />

                  {/* Glowing Dots */}
                  <circle cx="120" cy="180" r="4.5" fill="#4f46e5" />
                  <circle cx="340" cy="110" r="4.5" fill="#4f46e5" />
                  <circle cx="560" cy="45" r="4.5" fill="#4f46e5" />
                  <circle cx="670" cy="30" r="5" fill="#10b981" />
                </>
              ) : (
                <>
                  {/* Conversion Comparatives (Bar graphs representations) */}
                  <rect x="60" y="160" width="40" height="70" fill="#cbd5e1" rx="4" />
                  <rect x="110" y="80" width="40" height="150" fill="#4f46e5" rx="4" />

                  <rect x="250" y="180" width="40" height="50" fill="#cbd5e1" rx="4" />
                  <rect x="300" y="100" width="40" height="130" fill="#06b6d4" rx="4" />

                  <rect x="440" y="195" width="40" height="35" fill="#cbd5e1" rx="4" />
                  <rect x="490" y="60" width="40" height="170" fill="#7c3aed" rx="4" />
                </>
              )}
            </svg>

            {/* Float values markers */}
            {activeChart === 'revenue' && (
              <div className="absolute top-4 right-10 p-2.5 bg-slate-900 text-white rounded-lg text-[9px] font-mono leading-none shadow-xs pointer-events-none">
                <span className="text-emerald-400 font-black">+30% Growth Triggered</span>
              </div>
            )}
          </div>

          <div className="p-3 bg-indigo-50/20 border border-indigo-100 rounded-xl text-center text-xs text-indigo-900 leading-relaxed font-semibold">
            Predictive summary: Mahasi AI autonomous Whatsapp vouchers recovered 29.4% extra checkouts, adding Rp12,000,000 in monthly sales volume.
          </div>
        </div>

        {/* Intelligence Insights Side Block */}
        <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-6 flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" /> AI Advisor Insights Matrix
            </h3>
            <p className="text-slate-500 text-[11px] mt-0.5 font-sans">Active observations logged in memory.</p>
          </div>

          <div className="space-y-4 flex-1 py-1">
            <div className="space-y-1.5 pb-3 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-800">WhatsApp Follow-up SLA</h4>
                <span className="text-[10px] font-bold text-indigo-600 font-mono">Highly Effective</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Vektor (Sales) completed follow-up negotiation sequences within 4.5 minutes. Lead translation rates soared by 124% compared to late email workflows.
              </p>
            </div>

            <div className="space-y-1.5 pb-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-800">Revenue Cost Protection</h4>
                <span className="text-[10px] font-bold text-emerald-600 font-mono">Safe Parameter</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Ledger (Finance) cost audits validated total summer discount cost factors. Target margins remained at 74% (minimum safe benchmark set at 65%).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900 text-white font-mono text-[10px] space-y-1 leading-snug">
            <div><span className="text-slate-400">Total SLA SLA Check:</span> 96.4% completed successfully</div>
            <div><span className="text-slate-400">Task Audit queue:</span> Zero blocks pending</div>
          </div>
        </div>
      </div>
    </div>
  );
}
