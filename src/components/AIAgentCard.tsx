import { useState } from 'react';
import {
  Brain,
  Handshake,
  Megaphone,
  Headphones,
  Wallet,
  BarChart3,
  Bot,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Search,
  Sliders,
  Check,
  Fingerprint,
  Database,
  History
} from 'lucide-react';
import { AIAgent, AgentStatus } from '../types';

interface AIAgentCardProps {
  agents: AIAgent[];
  onTogglePermission: (agentId: string, permissionName: string) => void;
}

export default function AIAgentCard({ agents, onTogglePermission }: AIAgentCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>("ceo");

  const getAgentIcon = (avatar: string, size = "w-5 h-5") => {
    switch (avatar) {
      case 'Brain': return <Brain className={`${size} text-indigo-600`} />;
      case 'Handshake': return <Handshake className={`${size} text-emerald-600`} />;
      case 'Megaphone': return <Megaphone className={`${size} text-rose-600`} />;
      case 'Headphones': return <Headphones className={`${size} text-cyan-600`} />;
      case 'Wallet': return <Wallet className={`${size} text-amber-600`} />;
      case 'BarChart3': return <BarChart3 className={`${size} text-teal-600`} />;
      default: return <Bot className={`${size} text-slate-500`} />;
    }
  };

  const getStatusBadgeStyle = (status: AgentStatus) => {
    switch (status) {
      case AgentStatus.THINKING:
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case AgentStatus.PLANNING:
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case AgentStatus.EXECUTING:
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case AgentStatus.WAITING_APPROVAL:
        return 'bg-amber-100 text-amber-800 border-amber-200 animate-pulse';
      case AgentStatus.ESCALATED:
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getAgentColorBg = (avatar: string) => {
    switch (avatar) {
      case 'Brain': return 'bg-indigo-50 border-indigo-100 text-indigo-700';
      case 'Handshake': return 'bg-emerald-50 border-emerald-100 text-emerald-700';
      case 'Megaphone': return 'bg-rose-50 border-rose-100 text-rose-700';
      case 'Headphones': return 'bg-cyan-50 border-cyan-100 text-cyan-700';
      case 'Wallet': return 'bg-amber-50 border-amber-100 text-amber-700';
      case 'BarChart3': return 'bg-indigo-50 border-indigo-100 text-indigo-700';
      default: return 'bg-slate-50 border-slate-100 text-slate-700';
    }
  };

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

  return (
    <div className="space-y-6">
      {/* Search and control header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Operational AI Workforce</h2>
          <p className="text-xs text-slate-500 mt-1">Review active agents, check capacities, and configure strategic authorization parameters.</p>
        </div>
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search active agents..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 focus:outline-hidden focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Agents Grid list selection */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              onClick={() => setSelectedAgentId(agent.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative ${
                selectedAgentId === agent.id
                  ? 'bg-indigo-50/20 border-indigo-500 shadow-md ring-4 ring-indigo-50/50'
                  : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl border ${getAgentColorBg(agent.avatar)}`}>
                  {getAgentIcon(agent.avatar)}
                </div>
                <span className={`text-[9px] font-black px-2 py-0.5 rounded border uppercase font-mono ${getStatusBadgeStyle(agent.status)}`}>
                  {agent.status.replace('_', ' ')}
                </span>
              </div>

              <h3 className="text-sm font-extrabold text-slate-800">
                {agent.name} <span className="text-[10px] font-mono text-slate-400">({agent.id.toUpperCase()})</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium leading-tight">{agent.role}</p>

              {/* Mini task line */}
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-zinc-600 line-clamp-2">
                <span className="font-bold text-slate-700 font-mono">Current Task:</span> {agent.currentTask}
              </div>

              {selectedAgentId === agent.id && (
                <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-indigo-500" />
              )}
            </div>
          ))}
        </div>

        {/* Right column - Selected agent details & interactive permissions block */}
        <div className="space-y-6">
          <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-5 text-left">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className={`p-3 rounded-2xl border ${getAgentColorBg(selectedAgent.avatar)}`}>
                {getAgentIcon(selectedAgent.avatar, "w-6 h-6")}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-[#0D0D15]">{selectedAgent.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono font-black uppercase border ${
                    selectedAgent.riskLevel === 'High' ? 'bg-red-50 text-red-700 border-red-100 animate-pulse' :
                    selectedAgent.riskLevel === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                    'bg-emerald-50 text-emerald-700 border-emerald-100'
                  }`}>
                    {selectedAgent.riskLevel} Risk
                  </span>
                </div>
                <span className="text-xs text-slate-500 leading-tight block mt-0.5">{selectedAgent.role}</span>
              </div>
            </div>

            {/* Confidence & Accuracy Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-bold text-slate-500 font-mono flex items-center gap-1">
                  <Fingerprint className="w-3.5 h-3.5 text-indigo-500" /> Operational Accuracy
                </span>
                <span className="font-extrabold text-slate-800 font-mono">{selectedAgent.confidence}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${selectedAgent.confidence}%` }} />
              </div>
            </div>

            {/* Current Active Task Block */}
            <div className="p-3 bg-indigo-50/30 border border-indigo-100 rounded-2xl">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 font-mono block">Current Active Task</span>
              <p className="text-xs text-slate-700 mt-1.5 font-medium leading-relaxed">
                {selectedAgent.currentTask}
              </p>
            </div>

            {/* Capabilities badges block */}
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block">Capabilities Specializations</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedAgent.capabilities.map((cap, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] leading-tight text-slate-600 block">
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Memory list */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#4F46E5] font-mono block flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> Long-Term Business Memory
              </span>
              <ul className="space-y-2 text-xs text-slate-650 font-sans">
                {selectedAgent.memory?.map((mem, idx) => (
                  <li key={idx} className="flex gap-2 items-start leading-tight">
                    <Check className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{mem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Decision Rules and Safety limits */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 font-mono block flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Safety Guardrail Decision Rules
              </span>
              <div className="space-y-2 text-xs font-mono text-slate-600">
                {selectedAgent.decisionRules?.map((rule, idx) => (
                  <div key={idx} className="p-2 border border-slate-100 bg-slate-50 rounded-xl leading-relaxed">
                    💡 {rule}
                  </div>
                ))}
              </div>
            </div>

            {/* Micro permissions list toggle */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 font-mono">Authorization Policy Controls</span>
                <Sliders className="w-3.5 h-3.5 text-slate-400" />
              </div>

              <div className="space-y-2.5">
                {Object.entries(selectedAgent.permissions).map(([permName, pValue]) => (
                  <div key={permName} className="flex justify-between items-start gap-3">
                    <span className="text-xs text-slate-600 leading-normal">{permName}</span>
                    <button
                      type="button"
                      onClick={() => onTogglePermission(selectedAgent.id, permName)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-all outline-hidden ${
                        pValue ? 'bg-indigo-600' : 'bg-slate-200'
                      }`}
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition-transform ${
                        pValue ? 'translate-x-4' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Action History logs */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block flex items-center gap-1.5">
                <History className="w-3.5 h-3.5" /> Action History Logs Registry
              </span>
              <div className="space-y-2.5">
                {selectedAgent.actionHistory?.map((hist, idx) => (
                  <div key={idx} className="flex gap-2 text-xs">
                    <span className="text-[10px] font-mono text-slate-400 shrink-0 select-none mt-0.5">{hist.timestamp}</span>
                    <span className="text-slate-600 leading-tight">{hist.action}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
