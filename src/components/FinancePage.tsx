import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EmptyTableState } from './EmptyStates';
import {
  Wallet,
  DollarSign,
  TrendingUp,
  Percent,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  Plus,
  ArrowDownRight,
  TrendingDown,
  Activity,
  FileSpreadsheet,
  X
} from 'lucide-react';

export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  issuedDate: string;
  status: 'Paid' | 'Sent' | 'Overdue';
}

interface FinancePageProps {
  invoices: Invoice[];
  setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
  analytics: {
    revenue: number;
    newCustomers: number;
    activeLeads: number;
    tasksCompleted: number;
    agentEfficiency: number;
  };
  onUpdateRevenue: (addition: number) => void;
  onAppendLog: (agentId: string, name: string, actionDesc: string, type: any) => void;
}

export default function FinancePage({
  invoices,
  setInvoices,
  analytics,
  onUpdateRevenue,
  onAppendLog
}: FinancePageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Invoice states
  const [client, setClient] = useState("");
  const [amt, setAmt] = useState<number>(12500000);
  const [invStatus, setInvStatus] = useState<Invoice['status']>('Sent');

  const handleMarkAsPaid = (invId: string) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id === invId) {
        if (inv.status !== 'Paid') {
          // Update global state: Add to revenue
          onUpdateRevenue(inv.amount);

          // Append audit logs
          onAppendLog("finance", "Ledger (Finance)", `Invoice Reconciled! Received payment from "${inv.clientName}" amounting to Rp${inv.amount.toLocaleString('id-ID')} via bank transfer webhook.`, "success");

          return { ...inv, status: 'Paid' };
        }
      }
      return inv;
    }));
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!client.trim()) return;

    const freshInv: Invoice = {
      id: `inv_${Date.now()}`,
      clientName: client,
      amount: Number(amt),
      issuedDate: "Today",
      status: invStatus
    };

    setInvoices(prev => [freshInv, ...prev]);

    if (invStatus === 'Paid') {
      onUpdateRevenue(Number(amt));
      onAppendLog("finance", "Ledger (Finance)", `Generated and reconciled completed payment from: ${client} (+Rp${Number(amt).toLocaleString('id-ID')})`, "success");
    } else {
      onAppendLog("finance", "Ledger (Finance)", `Dispatched invoice to company client: "${client}" (Rp${Number(amt).toLocaleString('id-ID')})`, "info");
    }

    setClient("");
    setIsModalOpen(false);
  };

  const expensesVal = 24500000;
  const grossTotalSales = analytics.revenue;
  const netEarningsSum = grossTotalSales - expensesVal;
  const calculatedMargin = (((netEarningsSum) / (grossTotalSales || 1)) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
            <Wallet className="w-6 h-6 text-[#2563EB]" /> Core Financial Ledger &amp; Cashflow
          </h1>
          <p className="text-xs text-slate-500 mt-1">Audit active profit margins, verify cash ratios, and trigger instant webhook payment reconciliations.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold font-sans transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Issue Invoice</span>
        </button>
      </div>

      {/* Finance metrics spreadsheet cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            <span>Gross Sales Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-800 mt-2 font-mono">Rp{grossTotalSales.toLocaleString('id-ID')}</div>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold border border-emerald-100 px-1.5 py-0.5 rounded mt-1.5 inline-block font-sans">
            Pre-tax values reconciled
          </span>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            <span>Operating Expenses</span>
            <ArrowDownRight className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-[#EF4444] mt-2 font-mono">Rp{expensesVal.toLocaleString('id-ID')}</div>
          <span className="text-[10px] bg-slate-50 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded mt-1.5 inline-block font-sans">
            Covers agent token costs
          </span>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            <span>Net Corporate Earnings</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 mt-2 font-mono">Rp{netEarningsSum.toLocaleString('id-ID')}</div>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold border border-emerald-100 px-1.5 py-0.5 rounded mt-1.5 inline-block font-sans">
            Positive Cash flow ratio
          </span>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            <span>Gross Profit Margin</span>
            <Percent className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-indigo-600 mt-2 font-mono">{calculatedMargin}%</div>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 px-1.5 py-0.5 rounded mt-1.5 inline-block font-sans">
            Industry Benchmark Limit: 65%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Invoice Grid spreadsheet */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4 text-left">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <FileSpreadsheet className="w-4 h-4 text-slate-500" /> Ledger Invoices &amp; Receivables
            </h3>
            <span className="text-[11px] font-mono text-slate-450 uppercase font-black">Secure SLA accounting</span>
          </div>

          <div className="overflow-x-auto">
            {invoices.length === 0 ? (
              <EmptyTableState
                icon={<FileSpreadsheet className="w-8 h-8 text-slate-400" />}
                title="No Invoices Issued"
                description="Create your first client invoice or enable Hackathon Demo Mode to see sample customer billing accounts."
                ctaText="Create Invoice"
                onCtaClick={() => setIsAddModalOpen(true)}
              />
            ) : (
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="border-b border-slate-100 font-mono text-[9px] text-slate-400 uppercase tracking-wider font-bold">
                    <th className="pb-3 pr-2 w-16 text-center">Receipt ID</th>
                    <th className="pb-3 pr-2">Company / Customer Client</th>
                    <th className="pb-3 pr-2">Billing Amount</th>
                    <th className="pb-3 pr-2">Issued Date</th>
                    <th className="pb-3 pr-2">Operational State</th>
                    <th className="pb-3 text-right">Accounting Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 leading-relaxed">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="text-[11.5px] font-medium leading-none h-12">
                      <td className="pr-2 font-mono text-slate-400 text-center uppercase tracking-wide">
                        #{inv.id.substring(4, 8)}
                      </td>
                      <td className="pr-2 font-bold text-slate-800">{inv.clientName}</td>
                      <td className="pr-2 font-bold font-mono text-slate-700">Rp{inv.amount.toLocaleString('id-ID')}</td>
                      <td className="pr-2 text-slate-500 font-mono">{inv.issuedDate}</td>
                      <td className="pr-2">
                        <span className={`inline-flex items-center gap-1 text-[9px] font-black font-mono leading-none px-2 py-0.5 rounded border uppercase ${
                          inv.status === 'Paid' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' :
                          inv.status === 'Overdue' ? 'bg-rose-50 border-rose-100 text-rose-700 animate-pulse' :
                          'bg-amber-50 border-amber-100 text-amber-700'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="text-right">
                        {inv.status !== 'Paid' ? (
                          <button
                            onClick={() => handleMarkAsPaid(inv.id)}
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 font-bold font-sans text-[10px] text-white rounded shadow-xs cursor-pointer inline-flex items-center gap-1"
                          >
                            <CheckCircle className="w-3 h-3 text-white" />
                            <span>Mark Paid</span>
                          </button>
                        ) : (
                          <span className="text-[11px] font-bold text-slate-400 font-mono flex items-center justify-end gap-1 select-none pr-3">
                            Reconciled ✔
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Operating Cashflow trends visualizations / warnings */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 border border-slate-200/80 rounded-3xl shadow-xs space-y-4 text-left">
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider font-mono border-b border-slate-100 pb-2">
              Corporate Cash trend
            </h4>

            {/* Custom SVG Trend Graph */}
            <div className="h-40 w-full relative flex items-end">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="cashGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4338ca" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#4338ca" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 85 Q 25 70 50 40 T 100 15 L 100 100 L 0 100 Z"
                  fill="url(#cashGrad)"
                />
                <path
                  d="M 0 85 Q 25 70 50 40 T 100 15"
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="2"
                />
              </svg>
              <div className="absolute bottom-2 left-2 text-[8px] font-mono font-bold text-slate-400 select-none">May 01</div>
              <div className="absolute top-2 right-2 text-[8px] font-mono font-bold text-[#4f46e5] select-none">Target: 30% Growth</div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-slate-800">Payment Auto-Reconciliation active</h5>
                <p className="text-[10.5px] leading-relaxed text-slate-500 mt-0.5">
                  Ledger (Finance) agent automatically reconciles invoices. Receipts are synced with Stripe and Google Sheets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice modal generation */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-205 p-6 max-w-sm w-full shadow-2xl text-left">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1">
                <Plus className="w-4 h-4 text-blue-600" /> Raise Billing Invoice
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded bg-slate-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Debtor Name / Company</label>
                <input
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="e.g. Wayne Enterprises"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-hidden"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Billing Amount (Rp)</label>
                  <input
                    type="number"
                    value={amt}
                    onChange={(e) => setAmt(Number(e.target.value))}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Due Type Status</label>
                  <select
                    value={invStatus}
                    onChange={(e) => setInvStatus(e.target.value as any)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    <option value="Sent">Sent (Pending)</option>
                    <option value="Paid">Pre-paid (Completed)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-2.5 bg-[#2563EB] text-white rounded-xl text-xs font-bold transition-all shadow-sm text-center"
              >
                Disburse Invoice
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
