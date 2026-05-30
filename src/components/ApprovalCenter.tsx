import { CheckCircle2, XCircle, AlertTriangle, Lock, ShieldCheck, HelpCircle, Bot } from 'lucide-react';
import { ApprovalRequest } from '../types';

interface ApprovalCenterProps {
  requests: ApprovalRequest[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export default function ApprovalCenter({ requests, onApprove, onReject }: ApprovalCenterProps) {
  return (
    <div className="space-y-6">
      {/* Header Profile */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Human Authorization Center</h2>
          <p className="text-xs text-slate-500 mt-1">
            Certified safe operations chamber. Review and sign-off on strategic discounts, ad budgets, and external contract webhooks.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Operational Trust Guard Safe</span>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="p-8 text-center bg-white border border-slate-200/80 rounded-3xl space-y-3 max-w-lg mx-auto">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">All Operations Certified &amp; Complete</h3>
          <p className="text-slate-500 text-xs">
            There are currently no actions seeking human-in-the-loop validation blocks. Your agents are operating smoothly within policy boundaries.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((req) => (
            <div key={req.id} className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500" />

              <div className="flex justify-between items-center text-xs">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-100 text-amber-800 font-extrabold font-mono text-[9px] uppercase tracking-wider">
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                  Risk Level: {req.risk}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">ID: {req.id.toUpperCase()}</span>
              </div>

              <div>
                <h3 className="text-sm font-black text-slate-800 leading-snug">{req.title}</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-mono">
                  {req.description}
                </p>
              </div>

              {/* Cost parameter sheet */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5 text-[11px] text-slate-600 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Segment:</span>
                  <span className="font-semibold text-slate-800">128 CRM Members</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Projected Value:</span>
                  <span className="font-semibold text-slate-800">{req.impact}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Margin parameters:</span>
                  <span className="font-semibold text-emerald-600 truncate max-w-[140px]" title={req.marginStatus}>
                    {req.marginStatus.split(' ')[0]}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => onApprove(req.id)}
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-[11px] rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1 select-none"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve &amp; Launch</span>
                </button>
                <button
                  type="button"
                  onClick={() => onReject(req.id)}
                  className="px-3 py-2.5 bg-white border border-slate-200 text-slate-600 font-semibold text-[11px] rounded-xl hover:bg-slate-50 cursor-pointer flex items-center justify-center gap-1 select-none"
                >
                  <XCircle className="w-3.5 h-3.5 text-rose-500" />
                  <span>Reject</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Verification instructions panel */}
      <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-3xl space-y-3">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Lock className="w-4 h-4 text-indigo-500" /> Safety Gatekeeping Protocols
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Under Mahasi AI policy safety laws, your agents are strictly blocked from editing payment pricing formulas, altering bank reconciliation tokens, or publishing public newsletter streams exceeding 100 recipients without explicit dashboard signature keys. Disabling these layers is prohibited.
        </p>
      </div>
    </div>
  );
}
