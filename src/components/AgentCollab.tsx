import React, { useState, useRef, useEffect } from 'react';
import {
  Brain,
  Handshake,
  Megaphone,
  Headphones,
  Wallet,
  BarChart3,
  Bot,
  Send,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { AIAgent, CollaborationMessage } from '../types';

interface AgentCollabProps {
  agents: AIAgent[];
  collabMessages: CollaborationMessage[];
  onAddCollabMessage: (msg: string) => void;
}

export default function AgentCollab({
  agents,
  collabMessages,
  onAddCollabMessage
}: AgentCollabProps) {
  const [typedMessage, setTypedMessage] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [collabMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    onAddCollabMessage(typedMessage);
    setTypedMessage("");
  };

  const getAgentColorBg = (avatar: string) => {
    switch (avatar) {
      case 'Brain': return 'bg-indigo-50 border-indigo-100 text-indigo-700';
      case 'Handshake': return 'bg-emerald-50 border-emerald-100 text-emerald-700';
      case 'Megaphone': return 'bg-rose-50 border-rose-100 text-rose-700';
      case 'Headphones': return 'bg-cyan-50 border-cyan-100 text-cyan-700';
      case 'Wallet': return 'bg-amber-50 border-amber-100 text-amber-700';
      default: return 'bg-slate-50 border-slate-100 text-slate-700';
    }
  };

  const getAgentIcon = (avatar: string, size = "w-4 h-4") => {
    switch (avatar) {
      case 'Brain': return <Brain className={`${size} text-indigo-600`} />;
      case 'Handshake': return <Handshake className={`${size} text-emerald-600`} />;
      case 'Megaphone': return <Megaphone className={`${size} text-rose-600`} />;
      case 'Headphones': return <Headphones className={`${size} text-cyan-600`} />;
      case 'Wallet': return <Wallet className={`${size} text-amber-600`} />;
      case 'BarChart3': return <BarChart3 className={`${size} text-teal-600`} />;
      default: return <Bot className={`${size} text-slate-400`} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Agent Collaboration Room</h2>
        <p className="text-xs text-slate-500 mt-1">
          Monitor your AI workforce debating plans, negotiating costs, and finalizing strategy drafts over continuous streams.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
        {/* Left Side: Active agents list */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block">Delegation Team</span>
          <div className="space-y-3.5">
            {agents.map((agent) => (
              <div key={agent.id} className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg border ${getAgentColorBg(agent.avatar)}`}>
                  {getAgentIcon(agent.avatar, "w-4.5 h-4.5")}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    {agent.name}
                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </h4>
                  <p className="text-[10px] text-slate-500 leading-none">{agent.role.split(' ')[0]}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <span className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wider">Session Memory Context</span>
            <div className="mt-2 p-3 bg-indigo-50/20 border border-indigo-100/50 rounded-xl text-[10px] text-indigo-900 leading-relaxed font-semibold">
              Primary Objective active: "Double seasonal SaaS checkout and launch summer coaching packages."
            </div>
          </div>
        </div>

        {/* Center: Collaboration thread logs */}
        <div className="lg:col-span-2 p-5 bg-white border border-slate-200/80 rounded-3xl shadow-xs flex flex-col justify-between min-h-[460px]">
          <div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" /> Live Multi-Agent Stream
              </span>
              <span className="text-[9px] font-black uppercase font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">
                Connected
              </span>
            </div>

            {/* Message Chat Flow list */}
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
              {collabMessages.map((msg) => (
                <div key={msg.id} className="flex gap-3 items-start">
                  <div className={`p-2 rounded-xl border shrink-0 ${getAgentColorBg(msg.avatar)}`}>
                    {getAgentIcon(msg.avatar, "w-4 h-4")}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-extrabold text-slate-800">{msg.agentName}</span>
                      <span className="text-[9px] text-slate-400 uppercase tracking-wide font-mono">({msg.role})</span>
                      <span className="text-[9px] text-slate-400 font-mono ml-auto">{msg.timestamp}</span>
                    </div>
                    <p className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] text-slate-600 leading-relaxed font-mono">
                      {msg.message}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatBottomRef} />
            </div>
          </div>

          {/* Prompt interactive send box */}
          <form onSubmit={handleSendMessage} className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder="Inject strategic priorities or ask Astra details..."
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-xs bg-slate-50 text-slate-800 focus:outline-hidden focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
              required
            />
            <button
              type="submit"
              className="p-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs cursor-pointer flex items-center justify-center shrink-0 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right Side: Venture Decision / Metrics Summary */}
        <div className="p-5 bg-slate-900 border border-slate-800 text-white rounded-3xl shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 font-mono block">Proposal Digest</span>

            <div>
              <h3 className="text-sm font-extrabold tracking-tight">Launch Custom Summer Bundle campaign with checkout links</h3>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Proposed bundle reduces total package price by 29% for warm audiences. Initial target queue counts 128 dropouts.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2.5">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 font-mono block">Audited Metrics</span>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Target Segment:</span>
                  <span className="font-semibold text-slate-200">128 Warm Leads</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Confidence Factor:</span>
                  <span className="font-semibold text-indigo-400">94% Confidence</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Minimum Limit Cost:</span>
                  <span className="font-semibold text-emerald-400">&gt;65% Safe Margin</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-[10px] text-amber-300 leading-relaxed font-mono flex items-start gap-2 mt-4">
            <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400" />
            <span>Human verification in-effect. Summer campaign broadcast will queue until clicked.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
