import React, { useState } from 'react';
import {
  Plug,
  ChevronRight,
  Mail,
  MessageSquareText,
  ShoppingBag,
  CreditCard,
  Database,
  Slack,
  Wallet,
  ShieldCheck,
  Check,
  Search,
  Sparkles,
  RefreshCw,
  Clock,
  BookOpen,
  Users,
  Megaphone,
  CheckSquare,
  Activity,
  Play
} from 'lucide-react';
import { Integration } from '../types';
import { ElasticMcpClient } from '../lib/mcp/elasticMcpClient';

interface IntegrationsPageProps {
  integrations: Integration[];
  onToggleIntegration: (id: string) => void;
}

export default function IntegrationsPage({ integrations, onToggleIntegration }: IntegrationsPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Communication' | 'Payment' | 'Database'>('All');
  const [searchQuery, setSearchQuery] = useState("");

  // Elastic MCP management state
  const [mcpSearchTerm, setMcpSearchTerm] = useState("");
  const [mcpResults, setMcpResults] = useState<any[]>([]);
  const [isReindexing, setIsReindexing] = useState(false);
  const [isMcpSearching, setIsMcpSearching] = useState(false);
  const [mcpStatusMsg, setMcpStatusMsg] = useState("Connected. All nodes operating normally.");

  const handleMcpSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mcpSearchTerm.trim()) return;

    setIsMcpSearching(true);
    try {
      const results = await ElasticMcpClient.searchAll(mcpSearchTerm);
      setMcpResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsMcpSearching(false);
    }
  };

  const handleReindex = () => {
    setIsReindexing(true);
    setMcpStatusMsg("Reading database collections...");
    
    setTimeout(() => {
      setMcpStatusMsg("Verifying safety policy margins...");
      setTimeout(() => {
        setMcpStatusMsg("Tokenizing vector spaces and embeddings...");
        setTimeout(() => {
          setMcpStatusMsg("Sync complete. 1,245 documents embedded successfully.");
          setIsReindexing(false);
        }, 800);
      }, 800);
    }, 800);
  };

  const getIntegrationIcon = (id: string, color = "text-indigo-600") => {
    switch (id) {
      case 'gmail': return <Mail className={`w-5 h-5 ${color}`} />;
      case 'whatsapp': return <MessageSquareText className={`w-5 h-5 ${color}`} />;
      case 'shopify': return <ShoppingBag className={`w-5 h-5 ${color}`} />;
      case 'stripe': return <CreditCard className={`w-5 h-5 ${color}`} />;
      case 'google-sheets': return <Database className={`w-5 h-5 ${color}`} />;
      case 'slack': return <Slack className={`w-5 h-5 ${color}`} />;
      default: return <Wallet className={`w-5 h-5 ${color}`} />;
    }
  };

  const categories = ['All', 'Communication', 'Payment', 'Database'];

  const filtered = integrations.filter(i => {
    const matchesCategory = activeCategory === 'All' || i.category === activeCategory;
    const matchesSearch = i.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          i.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-left">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Connected Corporate Integrations</h2>
          <p className="text-xs text-slate-500 mt-1">
            Browse and connect secure APIs. Connected tools allow active AI Agents to query stocks, generate invoices, and send messages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            <span>Sandbox Mode Active</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-semibold text-indigo-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AES-256 OAuth Encryption</span>
          </div>
        </div>
      </div>

      {/* Elastic MCP Console Card */}
      <div className="p-6 bg-linear-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-3xl border border-indigo-500/40 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-500/20 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-indigo-300 font-mono text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-indigo-400" /> Partner Integration
            </div>
            <h3 className="text-base font-extrabold text-white tracking-tight">Elastic Model Context Protocol (MCP)</h3>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Provides the reasoning interface that links Gemini LLM to enterprise storage. Translates agent queries dynamically to vectorized matches.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleReindex}
              disabled={isReindexing}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600/30 border border-indigo-400/40 text-[10px] font-bold text-indigo-200 hover:bg-indigo-600/50 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 font-mono"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isReindexing ? 'animate-spin' : ''}`} />
              RE-INDEX CORP DATA
            </button>
            <span className="text-[9px] font-black uppercase font-mono px-2 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded">
              ONLINE
            </span>
          </div>
        </div>

        {/* MCP Diagnostics & Playground Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-1">
          {/* Diagnostic Info */}
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#a5b4fc]/70 font-mono font-bold block">Engine Status & Schema</span>
            <div className="space-y-3 font-mono text-[10px] leading-relaxed text-slate-300">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <div className="text-indigo-400 font-bold uppercase tracking-wide">Status Stream:</div>
                <div className="text-white text-xs leading-normal">{mcpStatusMsg}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-slate-400">Total Records</div>
                  <div className="text-white font-bold text-xs mt-0.5">1,245 profiles</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-slate-400">Server Endpoint</div>
                  <div className="text-white font-bold text-xs mt-0.5 truncate">/api/mcp/elastic</div>
                </div>
              </div>
            </div>
          </div>

          {/* Test Search field */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#a5b4fc]/70 font-mono font-bold block">Sandbox Search Simulator</span>
            <form onSubmit={handleMcpSearch} className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-indigo-300 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={mcpSearchTerm}
                    onChange={(e) => setMcpSearchTerm(e.target.value)}
                    placeholder="Enter query (e.g. discount policy, Siti Rahma, summer campaign)..."
                    className="w-full text-xs pl-9 pr-4 py-2.5 bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-indigo-400/30 rounded-xl focus:outline-none focus:border-indigo-400 font-medium text-white placeholder-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isMcpSearching}
                  className="px-4 bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg rounded-xl transition-all font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {isMcpSearching ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3 h-3 text-white fill-white" />
                  )}
                  TEST SEARCH
                </button>
              </div>
            </form>

            {/* Simulated retrieved snippets */}
            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {mcpResults.length > 0 ? (
                mcpResults.map((item: any, idx: number) => {
                  let S_Icon = BookOpen;
                  let colorCls = 'text-amber-400 bg-amber-400/10 border-amber-400/20';
                  if (item.sourceType === 'customers') {
                    S_Icon = Users;
                    colorCls = 'text-teal-400 bg-teal-400/10 border-teal-400/20';
                  } else if (item.sourceType === 'campaigns') {
                    S_Icon = Megaphone;
                    colorCls = 'text-rose-400 bg-rose-400/10 border-rose-400/20';
                  } else if (item.sourceType === 'approvals') {
                    S_Icon = CheckSquare;
                    colorCls = 'text-blue-400 bg-blue-400/10 border-blue-400/20';
                  } else if (item.sourceType === 'activity') {
                    S_Icon = Activity;
                    colorCls = 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
                  }

                  return (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1 text-[8px] font-bold font-mono uppercase px-1.5 py-0.5 rounded border ${colorCls}`}>
                          <S_Icon className="w-2.5 h-2.5" />
                          {item.sourceType}
                        </span>
                        <span className="text-[8px] text-indigo-300 font-mono">
                          Relevance Score: {item.relevanceScore.toFixed(3)}
                        </span>
                      </div>
                      <div className="font-bold text-white leading-tight mt-1">
                        {item.title}
                      </div>
                      <p className="text-[10px] text-slate-350 leading-relaxed font-mono truncate-2-lines line-clamp-2">
                        {item.snippet}
                      </p>
                    </div>
                  );
                })
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-indigo-400/20 text-center text-[10px] text-slate-400 font-mono">
                  No active playground results inside the query match container yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category selector & Search bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold select-none cursor-pointer border transition-all shrink-0 ${
                activeCategory === cat
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search active APIs & gateways..."
            className="w-full text-xs pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium text-slate-700"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-white border border-slate-200 rounded-3xl shadow-xs">
          <Plug className="w-10 h-10 mx-auto text-slate-300 mb-2 animate-pulse" />
          <p className="text-xs font-medium">No integrations found matching active queries.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((integration) => {
            const isConnected = integration.status === 'connected';
            return (
              <div
                key={integration.id}
                className="p-5 bg-white border border-slate-200/80 rounded-3xl shadow-xs flex flex-col justify-between space-y-4 transition-all hover:border-slate-300 hover:shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className={`p-2.5 rounded-xl border ${isConnected ? 'bg-indigo-50/50 border-indigo-100 text-indigo-700' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                      {getIntegrationIcon(integration.id, isConnected ? "text-indigo-600" : "text-slate-400")}
                    </div>
                    <span className={`text-[9px] font-black uppercase font-mono px-2 py-0.5 rounded border leading-none ${
                      isConnected ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}>
                      {integration.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                      {integration.name}
                      {isConnected && (
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </h3>
                    <p className="text-slate-500 text-[11px] mt-1 leading-normal font-sans">
                      {integration.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">
                    {integration.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleIntegration(integration.id)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold select-none cursor-pointer transition-all ${
                      isConnected
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                    }`}
                  >
                    {isConnected ? "Disconnect" : "Connect API"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sandbox Transaction Console */}
      <div className="p-6 bg-slate-950 text-slate-100 border border-slate-800 rounded-3xl shadow-lg space-y-4 font-mono text-left">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h4 className="text-xs font-black text-amber-400 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce"></span>
            NEUROVA SYSTEM SANDBOX INTEGRATIONS CONSOLE
          </h4>
          <span className="text-[10px] bg-slate-900 text-slate-400 border border-slate-800 px-2 py-0.5 rounded">
            ROUTING MODE: OFFLINE-SAFE
          </span>
        </div>

        <div className="space-y-2 text-[11px] leading-relaxed">
          <div className="text-slate-500">// Intercepting active external webhooks for safe dry-runs</div>
          <div className="flex gap-2 text-indigo-400">
            <span>[info]</span>
            <span className="text-slate-300">WhatsApp Business: Drafted templates loaded for trigger.</span>
          </div>
          <div className="flex gap-2 text-emerald-400">
            <span>[success]</span>
            <span className="text-slate-300">Stripe Checkout API: Reconciled mock payment event parsed.</span>
          </div>
          <div className="flex gap-2 text-rose-400">
            <span>[warning]</span>
            <span className="text-slate-300">Gmail Outreach Router: Outbox send actions restricted here. Reflected to local Activity Feed.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
