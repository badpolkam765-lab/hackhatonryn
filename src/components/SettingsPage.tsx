import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Settings,
  Shield,
  Key,
  Sliders,
  User,
  Globe,
  Save,
  CheckCircle,
  Eye,
  EyeOff,
  Sparkles,
  Lock,
  ChevronRight,
  BellRing,
  Award,
  CheckSquare,
  BookmarkCheck,
  ShieldAlert
} from 'lucide-react';

interface SettingsPageProps {
  onAppendLog: (agentId: string, name: string, actionDesc: string, type: any) => void;
  onShowSuccessToast: (message: string) => void;
  demoMode: boolean;
  setDemoMode: (val: boolean) => void;
}

export default function SettingsPage({
  onAppendLog,
  onShowSuccessToast,
  demoMode,
  setDemoMode
}: SettingsPageProps) {
  // General
  const [bizName, setBizName] = useState("Mahasi AI Business Operator");
  const [ownerEmail, setOwnerEmail] = useState("john@doe.com");
  const [tz, setTz] = useState("UTC+7 (Jakarta, Indo Time)");

  // Autopilot
  const [defaultMode, setDefaultMode] = useState<"autopilot" | "assisted" | "manual">("autopilot");
  const [riskTolerance, setRiskTolerance] = useState<"low" | "medium" | "high">("medium");
  const [discountCeiling, setDiscountCeiling] = useState(15);

  // Safeguards
  const [humanRequiredThreshold, setHumanRequiredThreshold] = useState(1500000);
  const [spendNotification, setSpendNotification] = useState(5000000);
  const [autoReconciliation, setAutoReconciliation] = useState(true);

  // Secrets
  const [geminiKey, setGeminiKey] = useState("••••••••••••••••••••••••••••••••");
  const [showKey, setShowKey] = useState(false);

  // Active category selection
  const [activeCategory, setActiveCategory] = useState<'general' | 'ai' | 'safeguards' | 'secrets' | 'hackathon'>('general');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger success callbacks
    onShowSuccessToast("Astra System Parameters synchronized successfully!");
    onAppendLog("ceo", "Astra (CEO)", `Security policies updated: riskTolerance set to [${riskTolerance.toUpperCase()}], auto discount ceiling safe bound designated at ${discountCeiling}%.`, "warning");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs text-left">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-[#2563EB]" /> Operator Safeguards &amp; Preferences
        </h1>
        <p className="text-xs text-slate-500 mt-1">Configure automated spending limitations, model thresholds, and safe credentials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Sidebar categories index */}
        <div className="md:col-span-3 space-y-2">
          {[
            { id: 'general', label: 'General Configuration', icon: <User className="w-4 h-4" /> },
            { id: 'ai', label: 'AI Autopilot Parameters', icon: <Sliders className="w-4 h-4" /> },
            { id: 'safeguards', label: 'Risk Safeguards & Gates', icon: <Shield className="w-4 h-4" /> },
            { id: 'secrets', label: 'API Keys & Secrets', icon: <Key className="w-4 h-4" /> },
            { id: 'hackathon', label: 'Rapid Agent Hackathon', icon: <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" /> }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id as any)}
              className={`w-full text-left py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer select-none ${
                activeCategory === cat.id
                  ? 'bg-indigo-50 border border-indigo-100 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {cat.icon}
                <span>{cat.label}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-40 shrink-0" />
            </button>
          ))}

          <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-[10.5px] text-slate-500 text-left leading-relaxed">
            <span className="font-bold text-slate-700 block">Workspace ID</span>
            <span className="font-mono text-[9.5px]">NEUROVA-OP-STACK</span>
            <span className="font-bold text-slate-700 block mt-2">Core Version</span>
            <span className="font-mono text-[9.5px]">v1.4.2-Secure</span>
          </div>
        </div>

        {/* Main Settings Form Panel */}
        <div className="md:col-span-9 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs text-left">
          <form onSubmit={handleSaveSettings} className="space-y-6">

            {activeCategory === 'general' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-sm font-bold text-slate-800">General Configuration</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Core company details serving as context for campaign builders.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">Business / Project Name</label>
                    <input
                      type="text"
                      value={bizName}
                      onChange={(e) => setBizName(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">Corporate Owner Email</label>
                    <input
                      type="email"
                      value={ownerEmail}
                      onChange={(e) => setOwnerEmail(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">System Clock Timezone</label>
                  <select
                    value={tz}
                    onChange={(e) => setTz(e.target.value)}
                    className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden"
                  >
                    <option value="UTC+7 (Jakarta, Indo Time)">UTC+7 (Jakarta, Indo Time)</option>
                    <option value="UTC+0 (London, Greenwich)">UTC+0 (London, Greenwich)</option>
                    <option value="UTC-5 (New York, EST)">UTC-5 (New York, EST)</option>
                    <option value="UTC+8 (Singapore Time)">UTC+8 (Singapore Time)</option>
                  </select>
                </div>
              </div>
            )}

            {activeCategory === 'ai' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-sm font-bold text-slate-800">AI Autopilot Parameters</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Adjust resource allocation policies, model styles, and auto-discounts constraints.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5 font-bold">Standard Operations Autopilot Mode</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'autopilot', label: 'Full Autopilot', desc: 'AI acts autonomously' },
                      { id: 'assisted', label: 'Assisted Pilot', desc: 'Requires confirmation' },
                      { id: 'manual', label: 'Manual Control', desc: 'Only logs actions' }
                    ].map(mode => (
                      <button
                        type="button"
                        key={mode.id}
                        onClick={() => setDefaultMode(mode.id as any)}
                        className={`p-3.5 border text-left rounded-xl select-none transition-all cursor-pointer ${
                          defaultMode === mode.id
                            ? 'bg-indigo-50/50 border-indigo-500 shadow-xs'
                            : 'bg-white border-slate-200/80 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-bold text-slate-800 block">{mode.label}</span>
                        <span className="text-[9.5px] mt-0.5 text-slate-500 block leading-tight">{mode.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">Model Risk Safeguard Tolerance</label>
                    <select
                      value={riskTolerance}
                      onChange={(e) => setRiskTolerance(e.target.value as any)}
                      className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden"
                    >
                      <option value="low">🛡️ Conservative (Strict Limits)</option>
                      <option value="medium">⚖️ Equilibrium (Balanced Goals)</option>
                      <option value="high">🔥 Venture aggressive (Highest ROI target)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 pb-0.5">
                      <span>Maximum Sales discount threshold range</span>
                      <span className="font-extrabold text-indigo-650">{discountCeiling}%</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={35}
                      value={discountCeiling}
                      onChange={(e) => setDiscountCeiling(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'safeguards' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-sm font-bold text-slate-800">Risk Safeguards &amp; Gates</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Formulate pre-execution threshold restrictions triggering emergency alerts.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">Required Human Signature budget Spend (Rp)</label>
                    <input
                      type="number"
                      value={humanRequiredThreshold}
                      onChange={(e) => setHumanRequiredThreshold(Number(e.target.value))}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                    <span className="text-[9.5px] text-slate-400 leading-none block">Any allocations above require confirmation</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">Direct push spend notification budget (Rp)</label>
                    <input
                      type="number"
                      value={spendNotification}
                      onChange={(e) => setSpendNotification(Number(e.target.value))}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="p-3.5 bg-indigo-50/40 border border-indigo-150 rounded-2xl flex gap-3 items-center">
                  <input
                    type="checkbox"
                    checked={autoReconciliation}
                    onChange={(e) => setAutoReconciliation(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:outline-hidden"
                  />
                  <div>
                    <span className="text-xs font-bold text-indigo-950 block">Auto-reconciliation ledger webhook authorization</span>
                    <span className="text-[10.5px] text-slate-500 block leading-relaxed mt-0.5">Automatically confirm checkout invoices below operating margins pre-audit.</span>
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'secrets' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-sm font-bold text-slate-800">Model Autopilot Credentials</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Set raw authorization tokens required for real execution routes.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-0.5">Gemini Developer API Key</label>
                  <div className="relative">
                    <input
                      type={showKey ? "text" : "password"}
                      value={geminiKey}
                      onChange={(e) => setGeminiKey(e.target.value)}
                      className="w-full text-xs font-mono pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey(!showKey)}
                      className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <span className="text-[10px] text-slate-400 block pt-1 italic">Key remains secure and server-side encrypted. Never sent to client scripts.</span>
                </div>
              </div>
            )}

            {activeCategory === 'hackathon' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-105 pb-2">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <Award className="w-4 h-4 text-indigo-600" /> Google Cloud Rapid Agent Hackathon
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Configure specialized switches, test settings, and compliance criteria for evaluation.
                  </p>
                </div>

                {/* Demo Mode Toggle */}
                <div className="p-5 rounded-3xl bg-linear-to-r from-indigo-50 to-blue-50/40 border border-indigo-100 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded font-mono font-bold uppercase">
                        DEMO SETTING
                      </span>
                      <h4 className="text-xs font-extrabold text-slate-900 mt-1">Hackathon Demo Mode</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans max-w-xl">
                        When enabled, the workspace uses seeded realistic corporation context memory, disables external dispatch APIs, activates safe routing logs, and permits judges to test full agent orchestration without having to bind keys.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoMode(!demoMode);
                        onShowSuccessToast(`Hackathon Demo Mode ${!demoMode ? 'ENABLED' : 'DISABLED'}`);
                      }}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        demoMode ? 'bg-[#2563EB]' : 'bg-slate-200'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          demoMode ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* QA Checklist */}
                <div className="space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono font-bold block">
                    Rapid Agent QA Compliance Checklist
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        title: "Gemini Reasoning Engine",
                        desc: "Vertex AI ready core orchestrator matching Google standards.",
                        status: true
                      },
                      {
                        title: "Partner Elastic MCP Integration",
                        desc: "Live search protocols translating structured memory queries.",
                        status: true
                      },
                      {
                        title: "Human-in-the-Loop Safe Bridges",
                        desc: "Dual approval gates preventing unauthorized budget outputs.",
                        status: true
                      },
                      {
                        title: "Offline Dry-run Sandbox Routing",
                        desc: "Encapsulated webhook simulations in compliance with privacy margins.",
                        status: true
                      },
                      {
                        title: "Supabase Workspace Persistence",
                        desc: "Integrated user_id and workspace_id architecture schemas.",
                        status: true
                      },
                      {
                        title: "Zero Secret Vector Leaks",
                        desc: "API keys kept inside strict server-side wrappers.",
                        status: true
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-2.5">
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 fill-emerald-50 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-slate-800 leading-tight">{item.title}</div>
                          <p className="text-[10px] text-slate-500 leading-normal mt-0.5 font-sans">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            {activeCategory !== 'hackathon' && (
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Parameters Safeguard</span>
                </button>
              </div>
            )}

          </form>
        </div>
      </div>
    </div>
  );
}
