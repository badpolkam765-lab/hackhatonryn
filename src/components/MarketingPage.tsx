import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EmptyTableState } from './EmptyStates';
import {
  Megaphone,
  Plus,
  TrendingUp,
  Sparkles,
  Award,
  Send,
  Eye,
  Edit,
  Mail,
  Zap,
  Tag,
  DollarSign,
  PieChart,
  Grid,
  CheckCircle,
  Clock,
  Trash2,
  X
} from 'lucide-react';

export interface Campaign {
  id: string;
  name: string;
  channel: 'Email' | 'Facebook' | 'Instagram' | 'TikTok' | 'Google Search';
  budget: number;
  conversions: number;
  revenue: number;
  status: 'Active' | 'Planning' | 'Completed' | 'Ready to Launch';
  launchedDaysAgo: number;
}

interface MarketingPageProps {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  onAppendLog: (agentId: string, name: string, actionDesc: string, type: any) => void;
  onUpdateRevenue: (addition: number) => void;
}

export default function MarketingPage({
  campaigns,
  setCampaigns,
  onAppendLog,
  onUpdateRevenue
}: MarketingPageProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Campaign Create states
  const [cName, setCName] = useState("");
  const [cChannel, setCChannel] = useState<'Email' | 'Facebook' | 'Instagram' | 'TikTok' | 'Google Search'>('Email');
  const [cBudget, setCBudget] = useState<number>(5000000);
  const [cStatus, setCStatus] = useState<Campaign['status']>('Planning');

  // Ad Copywriter Generator States
  const [targetSegment, setTargetSegment] = useState("Warm Leads");
  const [promoType, setPromoType] = useState("Summer Bundle 29% Off");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCopy, setGeneratedCopy] = useState<{
    subject: string;
    body: string;
    cta: string;
  } | null>({
    subject: "🔥 Double your SaaS margins this summer! (Siti, we designed this for you)",
    body: "Hi Budi,\n\nOur CEO agent Astra completed audits on our most critical operational margins. The verdict is clear: you're paying too much for piece-meal licenses. Today, we're officially rolling out our high-margin Summer SaaS Bundle. You get complete software access + 1-on-1 expert coaching for a unified discount price of Rp1.490.000 (valued at Rp2.100.000).\n\nOnly 128 licenses remain on this private invitation stream. Our automated Sales lead Vektor is standing by to customize payments over WhatsApp inside 5 minutes of opening this checkout link.",
    cta: "Secure my Private Summer Bundle &rarr;"
  });

  const handleGenerateAdCopy = () => {
    setIsGenerating(true);

    setTimeout(() => {
      // Intelligently generate customized copy blocks based on segment and promo selections
      let subject = "";
      let body = "";
      let cta = "";

      if (targetSegment === 'Abandon Carts') {
        subject = "🛒 Complete your checkout in 3 taps (Exclusive 12% cart voucher included)";
        body = `Hi Friend,\n\nWe noticed you left our high-end ${promoType} in your cart. Astra (CEO Agent) wants to ensure you hit your Q2 projections, so we've authorized a dynamic 12% voucher to protect your margin calculations. Vektor is on standby over WhatsApp to automate checkout for you.\n\nClaim this limited-time window. Your enterprise operator stack is fully optimized and ready to launch!`;
        cta = "Recover my Abandoned Cart &rarr;";
      } else if (targetSegment === 'Enterprise') {
        subject = "🏢 Scale your automated corporate workforce (74% Protected Margin Guide)";
        body = `Greetings,\n\nWe are reaching out to select enterprise stakeholders interested in our bespoke ${promoType}. Ledger (Finance) authenticated complete capital optimization parameters ensuring compliance metrics. Complete our contract webhook verification to deploy 6 specialized agents straight to your Corporate Workspace.`;
        cta = "Schedule VIP Enterprise Onboarding &rarr;";
      } else { // Warm Leads default
        subject = `🔥 Double your SaaS margins with our pre-approved: ${promoType}`;
        body = `Hello,\n\nWe tracked high activity indicators across your customer profile last week (engagement index 92%). To celebrate, Beacon (Marketing) configured a customized summer segments bundle pairing our core SaaS premium license with an option for Expert Coaching.\n\nValue basis: Rp1.490.000 down from Rp2.100.000. Under current corporate rules, margins are in the green. Vektor has your checkout token pre-loaded.`;
        cta = "Secure my Private Summer Bundle &rarr;";
      }

      setGeneratedCopy({ subject, body, cta });
      setIsGenerating(false);
      onAppendLog("marketing", "Beacon (Marketing)", `AI Ad Copy generated of interest for: [${targetSegment}] targeting [${promoType}]`, "success");
    }, 900);
  };

  const handleLaunchCampaign = (id: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        if (c.status !== 'Active') {
          onUpdateRevenue(c.budget * 2.4); // simulating high conversions ROI instantly
          onAppendLog("marketing", "Beacon (Marketing)", `Marketing campaign LAUNCHED: "${c.name}" on ${c.channel}. Instant initial conversion value added to revenues: +Rp${(c.budget * 2.4).toLocaleString('id-ID')}`, "success");
          return { ...c, status: 'Active' };
        }
      }
      return c;
    }));
  };

  const handleDeleteCampaign = (id: string) => {
    setCampaigns(prev => prev.filter(c => c.id !== id));
    onAppendLog("marketing", "Beacon (Marketing)", "Archived selected campaign record", "warning");
  };

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim()) return;

    const newCampaignItem: Campaign = {
      id: `camp_${Date.now()}`,
      name: cName,
      channel: cChannel,
      budget: Number(cBudget),
      conversions: 0,
      revenue: 0,
      status: cStatus,
      launchedDaysAgo: 0
    };

    setCampaigns(prev => [newCampaignItem, ...prev]);

    if (cStatus === 'Active') {
      onUpdateRevenue(Number(cBudget) * 2.2);
      onAppendLog("marketing", "Beacon (Marketing)", `Launched new live campaign: ${cName} on channel ${cChannel}`, "success");
    } else {
      onAppendLog("marketing", "Beacon (Marketing)", `Created draft pipeline campaign: "${cName}"`, "info");
    }

    setCName("");
    setIsAddModalOpen(false);
  };

  const getTotalCampsBudget = campaigns.reduce((acc, c) => acc + c.budget, 0);
  const getTotalCampsRev = campaigns.reduce((acc, c) => acc + c.revenue, 0);
  const avgCampConv = (campaigns.reduce((acc, c) => acc + c.conversions, 0) / (campaigns.length || 1)).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Megaphone className="w-6 h-6 text-[#2563EB]" /> AI Growth &amp; Campaign Operator
          </h1>
          <p className="text-xs text-slate-500 mt-1">Design target audience bundles, write copy blueprints, and track dynamic conversion analytics.</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Marketing KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Cumulative Campaigns Budget</span>
          <div className="text-2xl font-black text-slate-800 mt-2 font-mono">Rp{getTotalCampsBudget.toLocaleString('id-ID')}</div>
          <p className="text-[11px] text-slate-400 mt-1">Capital allocated across active channels</p>
        </div>
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Campaign Generated Sales</span>
          <div className="text-2xl font-black text-emerald-600 mt-2 font-mono">Rp{getTotalCampsRev.toLocaleString('id-ID')}</div>
          <p className="text-[11px] text-emerald-600 font-bold mt-1">Average ROI of {(getTotalCampsRev / (getTotalCampsBudget || 1)).toFixed(1)}x</p>
        </div>
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Average Click-to-Close Rate</span>
          <div className="text-2xl font-black text-[#2563EB] mt-2 font-mono">{avgCampConv}%</div>
          <p className="text-[11px] text-slate-400 mt-1">Industry standard benchmark 1.8%</p>
        </div>
      </div>

      {/* Main Grid: Left is campaign index cards, Right is AI Copywriter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Campaign Lists */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 font-mono">Active Campaigns Queue</h4>
            <span className="text-xs font-bold text-[#475569]">{campaigns.length} campaigns listed</span>
          </div>

          <div className="space-y-4">
            {campaigns.length === 0 ? (
              <EmptyTableState
                icon={<Megaphone className="w-8 h-8 text-slate-400" />}
                title="No Marketing Campaigns"
                description="Launch your first ad copy conversion cycle or enable Hackathon Demo Mode to see sample campaign performance numbers."
                ctaText="Launch Campaign"
                onCtaClick={() => setIsAddModalOpen(true)}
              />
            ) : campaigns.map((camp) => (
              <div
                key={camp.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-400 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[8.5px] font-black px-2 py-0.5 rounded border uppercase font-mono ${
                      camp.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100 animate-pulse' :
                      camp.status === 'Ready to Launch' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                      'bg-slate-50 text-slate-600 border-slate-200'
                    }`}>
                      {camp.status}
                    </span>
                    <span className="text-[10px] font-bold text-[#7C3AED] bg-purple-50 border border-purple-100 px-1.5 py-0.5 rounded font-mono">
                      {camp.channel}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0F172A] pt-1">{camp.name}</h3>
                  <span className="text-[10px] text-slate-400 block font-medium">Launched {camp.launchedDaysAgo} days ago</span>
                </div>

                {/* Margins/Revenue breakdown */}
                <div className="flex gap-6 sm:text-right font-mono text-[11px]">
                  <div>
                    <span className="text-slate-400 block font-sans text-[9px] font-bold uppercase tracking-wider">Budget</span>
                    <span className="font-bold text-slate-700">Rp{camp.budget.toLocaleString('id-ID')}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-sans text-[9px] font-bold uppercase tracking-wider">Conversions</span>
                    <span className="font-extrabold text-indigo-650">{camp.conversions}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-sans text-[9px] font-bold uppercase tracking-wider">Revenue</span>
                    <span className="font-bold text-emerald-600">Rp{camp.revenue.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                {/* Instant Launch Action button */}
                <div className="flex sm:flex-col gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-4">
                  {camp.status !== 'Active' && camp.status !== 'Completed' && (
                    <button
                      onClick={() => handleLaunchCampaign(camp.id)}
                      className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold shadow-xs cursor-pointer flex items-center gap-1 leading-none"
                    >
                      <Zap className="w-3 h-3 text-white fill-white" />
                      <span>Launch Campaign</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteCampaign(camp.id)}
                    className="p-1.5 bg-slate-50 hover:bg-rose-50 border border-slate-200 rounded-lg hover:border-rose-200 text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Copywriter Widget Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#A78BFA] font-mono flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" /> Beacon Campaign Copywriter
            </h4>
            <span className="text-[10px] uppercase tracking-widest text-[#2563EB] font-bold font-mono">Grounded by Memory</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-left">
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider font-mono block">Target Customer Segment</label>
                <select
                  value={targetSegment}
                  onChange={(e) => setTargetSegment(e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden"
                >
                  <option value="Warm Leads">Warm Leads (MQLs)</option>
                  <option value="Abandon Carts">Abandoned Checkout Lists</option>
                  <option value="Enterprise">Corporate Enterprise leads</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider font-mono block">Creative Campaign Theme</label>
                <select
                  value={promoType}
                  onChange={(e) => setPromoType(e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden"
                >
                  <option value="Summer Bundle 29% Off">Summer Bundle 29% Off package</option>
                  <option value="Expert 1-on-1 Coaching Link">Expert 1-on-1 Coaching bundle</option>
                  <option value="Direct checkout dynamic discount">Direct checkout dynamic discount</option>
                </select>
              </div>

              <button
                onClick={handleGenerateAdCopy}
                disabled={isGenerating}
                className="w-full py-2.5 bg-[#7C3AED] hover:bg-purple-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-slate-250 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>{isGenerating ? "Beacon is writing copy templates..." : "Generate AI Ad Copy"}</span>
              </button>
            </div>

            {/* Generated output */}
            {generatedCopy && (
              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs leading-relaxed">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase font-mono text-slate-400">Target Email Subject Line</span>
                  <div className="p-2 bg-slate-55 rounded-lg border border-slate-200 font-bold font-mono text-[11px] text-[#0F172A]">
                    {generatedCopy.subject}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase font-mono text-slate-400">Dynamic Campaign Body Code</span>
                  <textarea
                    rows={6}
                    value={generatedCopy.body}
                    onChange={(e) => setGeneratedCopy({ ...generatedCopy, body: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[10.5px] leading-relaxed text-[#475569] focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase font-mono text-slate-400">Primary Call To Action (Button link)</span>
                  <div className="p-2 bg-indigo-50/50 border border-indigo-150 rounded-lg font-bold text-center text-[#2563EB]">
                    {generatedCopy.cta}
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5 leading-none mt-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Approved copy pre-syncing with outbound bridges.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Campaign Create modal dialog */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-250 p-6 max-w-sm w-full shadow-2xl text-left">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1">
                <Plus className="w-4 h-4 text-blue-600" /> New Campaign
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded bg-slate-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Campaign Name</label>
                <input
                  type="text"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="e.g. Q3 Summer SaaS Clearance Promotion"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Channel</label>
                  <select
                    value={cChannel}
                    onChange={(e) => setCChannel(e.target.value as any)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    <option value="Email">Email Outbound</option>
                    <option value="Facebook">Facebook Ads</option>
                    <option value="Instagram">Instagram Stories</option>
                    <option value="TikTok">TikTok Video loops</option>
                    <option value="Google Search">Google Search AdWords</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Budget (Rp)</label>
                  <input
                    type="number"
                    value={cBudget}
                    onChange={(e) => setCBudget(Number(e.target.value))}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono block">Initial Status</label>
                <select
                  value={cStatus}
                  onChange={(e) => setCStatus(e.target.value as any)}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-xs bg-slate-50"
                >
                  <option value="Planning">Draft Planning</option>
                  <option value="Ready to Launch">Ready to Broadcast</option>
                  <option value="Active">Launch live instantly</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-2.5 bg-[#2563EB] text-white rounded-xl text-xs font-bold font-sans transition-all text-center"
              >
                Assemble Campaign
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
