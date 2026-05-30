import React, { useState, useEffect } from 'react';
import { Database, Plus, CheckCircle2, Trash2, Brain, AlertTriangle } from 'lucide-react';

interface MemoryItem {
  id: string;
  category: string;
  ruletext: string;
}

export default function RulesMemory() {
  const [memories, setMemories] = useState<MemoryItem[]>(() => {
    const saved = localStorage.getItem("operator_rules_memory");
    return saved ? JSON.parse(saved) : [
      { id: "m1", category: "Discount Thresholds", ruletext: "Sales Vektor can apply discount vouchers up to 10% automatically. Vouchers 11-15% require active Human approval. Discounts above 15% are blocked." },
      { id: "m2", category: "Core Brand Profile", ruletext: "Mahasi AI brand uses an elegant, highly concise, confident, and professional enterprise tone. Strictly avoid casual phrases or hype words." },
      { id: "m3", category: "Cost Base parameters", ruletext: "Product Cost basis: Premium License is Rp320.000. Minimum acceptable operational gross margins are set strictly above 65%." },
      { id: "m4", category: "Refund Guidelines", ruletext: "Support Agent Solv can execute customer checkout refunds under Rp500.000 for verified Stripe payment webhook exceptions." }
    ];
  });

  const [newCat, setNewCat] = useState("Discount Thresholds");
  const [newRule, setNewRule] = useState("");

  // Persist memory list across sessions
  useEffect(() => {
    localStorage.setItem("operator_rules_memory", JSON.stringify(memories));
  }, [memories]);

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRule.trim()) return;

    const newItem: MemoryItem = {
      id: `m_${Date.now()}`,
      category: newCat,
      ruletext: newRule
    };

    setMemories([...memories, newItem]);
    setNewRule("");
  };

  const handleDeleteMemory = (id: string) => {
    setMemories(memories.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Page Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Business Memory &amp; Operational Policies</h2>
        <p className="text-xs text-slate-500 mt-1">
          Specify core company rules, cost parameters, and refund boundaries. Your agents digest these rules on every micro-decision.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left Side: Create memory rule form */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <Brain className="w-4 h-4 text-indigo-500 animate-pulse" /> Add Core Policy Limit
          </h3>

          <form onSubmit={handleAddMemory} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono">Policy Category</label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 bg-slate-50/50"
              >
                <option value="Discount Thresholds">Discount Thresholds</option>
                <option value="Core Brand Profile">Core Brand Profile</option>
                <option value="Cost Base parameters">Cost Base parameters</option>
                <option value="Refund Guidelines">Refund Guidelines</option>
                <option value="CRM Escalation">CRM Escalation</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono">Guideline Instruction</label>
              <textarea
                value={newRule}
                onChange={(e) => setNewRule(e.target.value)}
                placeholder="e.g. Sales Vektor can negotiate custom pricing drafts with high-interest dropouts within standard cost limits..."
                rows={4}
                className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 focus:outline-hidden focus:border-indigo-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1 select-none"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Publish Memory Instruction</span>
            </button>
          </form>
        </div>

        {/* Right Side: Render Memory rule list cards */}
        <div className="lg:col-span-2 p-5 bg-white border border-slate-200/80 rounded-3xl shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3 mb-4">
              <Database className="w-4 h-4 text-indigo-500" /> Active Policy Registry Table ({memories.length})
            </h3>

            <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-2">
              {memories.map((mem) => (
                <div key={mem.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex gap-4 items-start relative group">
                  <span className="flex-none text-[9px] font-black px-2 py-1 bg-white border border-slate-250 rounded-md text-slate-600 font-mono uppercase tracking-wider leading-none">
                    {mem.category}
                  </span>
                  <div className="flex-1">
                    <p className="text-xs text-slate-600 leading-relaxed font-mono">
                      "{mem.ruletext}"
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteMemory(mem.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg cursor-pointer flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                    title="Revoke Memory Instruction"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/40 border border-amber-200/60 text-[10px] text-amber-800 leading-relaxed font-mono flex items-start gap-2 mt-4">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Operational safety rule: Revoking cost parameter memories will escalate active sales checkouts to permanent manual Human override.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
