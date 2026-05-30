import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EmptyTableState } from './EmptyStates';
import {
  TrendingUp,
  DollarSign,
  Activity,
  User,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  ArrowRight,
  Handshake,
  CheckCircle,
  Clock,
  Briefcase,
  Layers,
  ChevronRight,
  X
} from 'lucide-react';
import { AIAgent } from '../types';

export interface Deal {
  id: string;
  name: string;
  company: string;
  value: number;
  probability: number;
  status: 'New Lead' | 'Qualified' | 'Proposal Sent' | 'Negotiation' | 'Won' | 'Lost';
  assignedAgent: string;
  nextAction: string;
  expectedClose: string;
}

interface SalesPageProps {
  deals: Deal[];
  setDeals: React.Dispatch<React.SetStateAction<Deal[]>>;
  agents: AIAgent[];
  onAddTask: (task: { title: string; agentId: string; agentName: string; priority: 'High' | 'Medium' | 'Low'; dueDate: string; status: 'Backlog' | 'Planning' | 'Executing' | 'Waiting Approval' | 'Done' }) => void;
  onUpdateRevenue: (addition: number) => void;
  onAppendLog: (agentId: string, name: string, actionDesc: string, type: any) => void;
}

export default function SalesPage({
  deals,
  setDeals,
  agents,
  onAddTask,
  onUpdateRevenue,
  onAppendLog
}: SalesPageProps) {
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for creating a new Deal
  const [newName, setNewName] = useState("");
  const [newCompany, setNewCompany] = useState("");
  const [newValue, setNewValue] = useState<number>(15000000);
  const [newProb, setNewProb] = useState<number>(70);
  const [newStatus, setNewStatus] = useState<Deal['status']>('New Lead');
  const [selectedAgentId, setSelectedAgentId] = useState("sales");

  // Filter & Search
  const [searchQuery, setSearchQuery] = useState("");

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCompany.trim()) return;

    const matchedAgent = agents.find(a => a.id === selectedAgentId) || { name: 'Vektor', role: 'Sales' };
    const freshDeal: Deal = {
      id: `deal_${Date.now()}`,
      name: newName,
      company: newCompany,
      value: Number(newValue),
      probability: Number(newProb),
      status: newStatus,
      assignedAgent: `${matchedAgent.name} (${matchedAgent.role.split(' ')[0]})`,
      nextAction: "Perform introductory outreach via automated Gmail sequence",
      expectedClose: "30 Days"
    };

    setDeals(prev => [...prev, freshDeal]);

    // If marked Won instantly, increase total revenue
    if (newStatus === 'Won') {
      onUpdateRevenue(Number(newValue));
      onAppendLog("sales", "Vektor (Sales)", `New closed won deal injected: ${newName} of ${newCompany} (+Rp${Number(newValue).toLocaleString('id-ID')})`, "success");
    } else {
      onAppendLog("sales", "Vektor (Sales)", `New Sales pipeline lead created: ${newName} for ${newCompany}`, "info");
    }

    // Reset Form
    setNewName("");
    setNewCompany("");
    setIsAddModalOpen(false);
  };

  const handleUpdateDealStatus = (dealId: string, targetStatus: Deal['status']) => {
    setDeals(prev => prev.map(d => {
      if (d.id === dealId) {
        const wasWon = d.status === 'Won';
        const isNowWon = targetStatus === 'Won';

        if (!wasWon && isNowWon) {
          onUpdateRevenue(d.value);
          onAppendLog("sales", "Vektor (Sales)", `Pipeline DEAL closed WON! 🎉 ${d.name} at ${d.company} (+Rp${d.value.toLocaleString('id-ID')} added to sales totals)`, "success");
        } else if (wasWon && !isNowWon) {
          onUpdateRevenue(-d.value); // subtract
          onAppendLog("sales", "Vektor (Sales)", `Deal converted back from Won state: ${d.name}`, "warning");
        } else {
          onAppendLog("sales", "Vektor (Sales)", `Deal status transitioned: [${d.status}] -> [${targetStatus}]`, "info");
        }

        return { ...d, status: targetStatus };
      }
      return d;
    }));
  };

  const handleDeleteDeal = (dealId: string) => {
    const target = deals.find(d => d.id === dealId);
    if (target?.status === 'Won') {
      onUpdateRevenue(-target.value); // subtract revenue
    }
    setDeals(prev => prev.filter(d => d.id !== dealId));
    setSelectedDealId(null);
    onAppendLog("sales", "Vektor (Sales)", "Removed deal from active pipeline index.", "warning");
  };

  const handleTriggerFollowUp = (deal: Deal) => {
    // Generate Task
    onAddTask({
      title: `Sales negotiation outbound: Contact ${deal.name} at ${deal.company} regarding next milestones`,
      agentId: "sales",
      agentName: "Vektor (Sales)",
      priority: "High",
      dueDate: "Today",
      status: "Executing"
    });

    // Generate system log
    onAppendLog("sales", "Vektor (Sales)", `Initiated dynamic follow-up protocol for deal: "${deal.name}". Outbound message queued on API pipelines.`, "success");

    // Close detail view / drawer
    setSelectedDealId(null);

    // Prompt user with positive validation toast feedback is simulated by parent
  };

  const stages: Array<Deal['status']> = ['New Lead', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];

  const filteredDeals = deals.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Financial overview based on deals
  const totalPipeline = deals.reduce((acc, current) => current.status !== 'Lost' ? acc + current.value : acc, 0);
  const wonSales = deals.reduce((acc, curr) => curr.status === 'Won' ? acc + curr.value : acc, 0);
  const weightedPipeline = deals.reduce((acc, curr) => curr.status !== 'Lost' && curr.status !== 'Won' ? acc + (curr.value * (curr.probability / 100)) : acc, 0);

  const selectedDeal = deals.find(d => d.id === selectedDealId);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Handshake className="w-6 h-6 text-[#2563EB]" /> AI Sales Pipeline Operations
          </h1>
          <p className="text-xs text-slate-500 mt-1">Track active deals, autonomous sales negotiations, and client win rates.</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Deal Contract</span>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Gross Active Pipeline</span>
          <div className="text-2xl font-black text-slate-800 mt-2 font-mono">Rp{totalPipeline.toLocaleString('id-ID')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Excludes Lost contracts</p>
        </div>
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Weighted Forecast (AI)</span>
          <div className="text-2xl font-black text-indigo-600 mt-2 font-mono">Rp{weightedPipeline.toLocaleString('id-ID')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Sum of pipeline values * close %</p>
        </div>
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Closed Won Sales</span>
          <div className="text-2xl font-black text-emerald-600 mt-2 font-mono">Rp{wonSales.toLocaleString('id-ID')}</div>
          <p className="text-[11px] text-emerald-600 font-bold mt-1 inline-flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Reflected in revenue KPI</span>
          </p>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex bg-white p-4 rounded-xl border border-slate-200">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by client name, company, or brand..."
          className="w-full bg-slate-50 border border-slate-150 rounded-xl px-4 py-2 text-xs focus:outline-hidden"
        />
      </div>

      {/* Kanban Pipeline Board */}
      {deals.length === 0 ? (
        <EmptyTableState
          icon={<Handshake className="w-8 h-8 text-slate-400" />}
          title="No Active Deals"
          description="Create your first client sales deal workflow or enable Hackathon Demo Mode to see sample enterprise pipelines."
          ctaText="Add First Deal"
          onCtaClick={() => setIsAddModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageDeals = filteredDeals.filter(d => d.status === stage);
            const colSum = stageDeals.reduce((sum, current) => sum + current.value, 0);

            return (
              <div key={stage} className="min-w-[210px] bg-slate-50/50 rounded-2xl p-3 border border-slate-100 flex flex-col h-[480px]">
                {/* Kanban Column Title */}
                <div className="flex flex-col border-b border-slate-200 pb-2 mb-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800">{stage}</span>
                    <span className="text-[9px] font-bold font-mono text-slate-400 bg-white border border-slate-150 px-1.5 py-0.5 rounded leading-none">
                      {stageDeals.length}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-indigo-500 mt-1 block">
                    Rp{colSum.toLocaleString('id-ID')}
                  </span>
                </div>

                {/* Deal Cards Container */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {stageDeals.length === 0 ? (
                    <div className="h-16 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-300 text-[9px] font-bold text-center">
                      Empty Stage
                    </div>
                  ) : (
                    stageDeals.map((deal) => (
                      <div
                        key={deal.id}
                        onClick={() => setSelectedDealId(deal.id)}
                        className="bg-white p-3.5 border border-slate-200 rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer text-left space-y-2.5 relative group hover:border-[#2563EB]/40"
                      >
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 leading-tight block group-hover:text-indigo-600 truncate">
                            {deal.name}
                          </h4>
                          <span className="text-[10px] font-medium text-slate-400 truncate block mt-0.5">{deal.company}</span>
                        </div>

                        <div className="flex items-baseline justify-between text-[11px] font-mono leading-none border-t border-slate-100 pt-2 pb-0.5">
                          <span className="font-extrabold text-[#0F172A]">Rp{deal.value.toLocaleString('id-ID')}</span>
                          <span className="text-indigo-600 font-extrabold">{deal.probability}%</span>
                        </div>

                        {/* Info and Select Actions */}
                        <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1.5 border-t border-slate-50">
                          <span className="text-slate-500 leading-none truncate max-w-[110px]">@{deal.assignedAgent}</span>
                          <select
                            value={deal.status}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleUpdateDealStatus(deal.id, e.target.value as any)}
                            className="bg-slate-50 border border-slate-250 font-bold px-1 rounded hover:bg-slate-100"
                          >
                            {stages.map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: New Deal contract item */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-205 p-6 max-w-sm w-full shadow-2xl text-left">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1">
                <Plus className="w-4 h-4 text-blue-600" /> Issue Lead Deal
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded bg-slate-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateDeal} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Contact User Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Richard Hendriks"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Company / Business</label>
                <input
                  type="text"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  placeholder="e.g. Pied Piper Inc."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Deal Value (Rp)</label>
                  <input
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(Number(e.target.value))}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Close Probability %</label>
                  <input
                    type="number"
                    max={100}
                    value={newProb}
                    onChange={(e) => setNewProb(Number(e.target.value))}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Current Stage</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    {stages.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Sales Agent Handler</label>
                  <select
                    value={selectedAgentId}
                    onChange={(e) => setSelectedAgentId(e.target.value)}
                    className="w-full px-2 py-2 border border-[#E2E8F0] rounded-lg text-xs bg-slate-50"
                  >
                    {agents.map(a => (
                      <option key={a.id} value={a.id}>@{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-2.5 bg-[#2563EB] text-white rounded-xl text-xs font-bold transition-all shadow-sm block text-center"
              >
                Incorporate Deal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Slide-out Sidebar Drawer Detail Panel for selected deal */}
      <AnimatePresence>
        {selectedDealId && selectedDeal && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs" onClick={() => setSelectedDealId(null)} />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="z-10 w-96 bg-white border-l border-slate-200 h-full p-6 shadow-2xl relative flex flex-col justify-between text-left"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm font-extrabold text-slate-800">Sales Deal Profile</span>
                  </div>
                  <button
                    onClick={() => setSelectedDealId(null)}
                    className="p-1 rounded bg-slate-50 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h5 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono">Contract Name</h5>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1 leading-normal">{selectedDeal.name}</h3>
                  </div>

                  <div>
                    <h5 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono">Company / Organization</h5>
                    <p className="text-xs font-bold text-[#2563EB] mt-0.5">{selectedDeal.company}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono">Quoted Amount</h5>
                      <span className="text-base font-black text-slate-800 font-mono block mt-0.5">Rp{selectedDeal.value.toLocaleString('id-ID')}</span>
                    </div>

                    <div>
                      <h5 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono">Close Probability</h5>
                      <span className="text-base font-black text-indigo-600 font-mono block mt-0.5">{selectedDeal.probability}%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono font-mono">Assigned Partner</h5>
                      <span className="text-xs font-semibold text-slate-600 block mt-0.5">@{selectedDeal.assignedAgent}</span>
                    </div>

                    <div>
                      <h5 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono font-mono">Closing Goal</h5>
                      <span className="text-xs font-semibold text-slate-600 block mt-0.5">~ {selectedDeal.expectedClose}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-150 space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-[9px] uppercase font-black text-indigo-600 font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                      <span>AI Sales Advisor Recommendation</span>
                    </span>
                    <p className="text-[11px] text-indigo-950 font-sans leading-relaxed font-semibold">
                      "Client profile indicates standard retail parameters. Sending a direct WhatsApp checkout discount link is estimated to yield a +15% conversion improvement."
                    </p>
                  </div>
                </div>
              </div>

              {/* CRM Actions */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleTriggerFollowUp(selectedDeal)}
                  className="w-full py-3 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 transition-all select-none cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Ask Sales Agent to Follow Up</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteDeal(selectedDeal.id)}
                  className="w-full py-2.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl font-bold text-[11px] text-center transition-all select-none cursor-pointer"
                >
                  Delete Deal Record
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
