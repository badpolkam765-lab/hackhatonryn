import { useState } from 'react';
import { Search, Sparkles, Filter, TrendingUp, Mail, Bot } from 'lucide-react';
import { Customer } from '../types';

interface CustomersCRMProps {
  customers: Customer[];
}

export default function CustomersCRM({ customers }: CustomersCRMProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSegment, setSelectedSegment] = useState<string>("All");

  // Filter logic
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.status.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesSegment = selectedSegment === "All" || c.segment === selectedSegment;
    
    return matchesSearch && matchesSegment;
  });

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-left">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 font-sans tracking-tight">Strategic Target Cohorts CRM</h2>
          <p className="text-xs text-slate-500 mt-1">Review hot list leads automatically gathered and negotiated by Vektor (Sales) and Astra (CEO).</p>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-semibold text-indigo-800 font-mono">
          <TrendingUp className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
          <span>Active Pipeline: Rp12.000.000 Target</span>
        </div>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Search input */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads name or status..."
            className="w-full text-xs pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium text-slate-700"
          />
        </div>

        {/* Segment Tabs */}
        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {["All", "Warm Lead", "Enterprise", "Loyal Customer", "Inactive"].map((segment) => (
            <button
              key={segment}
              onClick={() => setSelectedSegment(segment)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold select-none cursor-pointer border transition-all shrink-0 ${
                selectedSegment === segment
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {segment}
            </button>
          ))}
        </div>
      </div>

      {/* Corporate table presentation */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs text-left">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" /> Lead Qualification Stream ({filteredCustomers.length} of {customers.length})
          </span>
          <span className="text-[10px] font-black uppercase font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">Live Operative</span>
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <Bot className="w-10 h-10 mx-auto text-slate-300 mb-2 animate-bounce-slow" />
            <p className="text-xs font-medium">No target leads match the active filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">
                  <th className="px-6 py-3.5">Lead Profiling</th>
                  <th className="px-6 py-3.5">Cohort Category</th>
                  <th className="px-6 py-3.5">Lead Score</th>
                  <th className="px-6 py-3.5">Workforce Operator</th>
                  <th className="px-6 py-3.5">Strategic Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-600">
                {filteredCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800 text-sm">{c.name}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-mono">
                        <Mail className="w-3 h-3" /> {c.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border font-mono ${
                        c.segment === 'Enterprise' ? 'bg-indigo-50 text-indigo-700 border-indigo-100 font-extrabold' :
                        c.segment === 'Warm Lead' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                        c.segment === 'Loyal Customer' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        'bg-slate-150 text-slate-500 border-slate-200'
                      }`}>
                        {c.segment}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold">
                      <span className={c.leadScore >= 85 ? 'text-emerald-600 font-black' : 'text-slate-600'}>
                        {c.leadScore}%
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {c.assignedAgent}
                    </td>
                    <td className="px-6 py-4 italic font-mono text-slate-500 text-[11px]">
                      "{c.status}"
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
