import React from 'react';
import { database } from '../lib/supabase';
import { brand } from '../config/brand';
import { 
  Database, 
  Plus, 
  Users, 
  Megaphone, 
  Plug, 
  Activity, 
  BarChart3, 
  Settings, 
  Play, 
  Lock
} from 'lucide-react';

interface EmptyStateProps {
  onEnableDemoMode?: () => void;
  onActionClick?: () => void;
}

export function SetupRequiredState({ onEnableDemoMode }: { onEnableDemoMode?: () => void }) {
  return (
    <div id="setup-required-state" className="flex flex-col items-center justify-center p-12 text-center bg-white border border-dashed border-slate-200 rounded-3xl space-y-4 max-w-2xl mx-auto shadow-sm my-8">
      <div className="h-14 w-14 bg-amber-55/40 text-amber-600 rounded-full flex items-center justify-center animate-pulse">
        <Database className="w-7 h-7" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-slate-800">Supabase Connection Required</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          {brand.name} is currently running in Live Data mode, but your Supabase environment credentials are not configured yet. Set up your environment variables or toggle Hackathon Demo Mode to explore with sample data.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <a 
          href="https://supabase.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer select-none"
        >
          <Database className="w-4 h-4 text-emerald-400" />
          <span>Connect Supabase</span>
        </a>
        {onEnableDemoMode && (
          <button 
            onClick={onEnableDemoMode}
            className="px-5 py-2.5 bg-[#2563EB]/10 hover:bg-[#2563EB]/25 text-[#2563EB] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer select-none"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Enable Demo Mode</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyDashboardState({ onEnableDemoMode }: { onEnableDemoMode?: () => void }) {
  return (
    <div id="empty-dashboard-state" className="flex flex-col items-center justify-center p-12 text-center bg-white border border-slate-200/80 rounded-3xl space-y-4 max-w-2xl mx-auto shadow-sm">
      <div className="h-14 w-14 bg-indigo-55/40 text-indigo-600 rounded-full flex items-center justify-center">
        <Activity className="w-7 h-7" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-slate-800">No Business Data Yet</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          Connect your tools, seed your first workspace database, or enable Hackathon Demo Mode to start tracking real operations.
        </p>
      </div>
      {onEnableDemoMode && (
        <button 
          onClick={onEnableDemoMode}
          className="px-5 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/10 flex items-center gap-1.5 cursor-pointer select-none"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Enable Demo Mode</span>
        </button>
      )}
    </div>
  );
}

export function EmptyChartState({ title = "No data available yet" }: { title?: string }) {
  return (
    <div id="empty-chart-state" className="h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-slate-50/50 border border-slate-100/80 rounded-2xl space-y-2">
      <BarChart3 className="w-8 h-8 text-slate-300" />
      <div className="space-y-1">
        <h4 className="text-xs font-bold text-slate-700">{title}</h4>
        <p className="text-[10px] text-slate-400 max-w-xs leading-normal">
          Connect business data or wait for agents to populate historical operations data.
        </p>
      </div>
    </div>
  );
}

export function EmptyTableState({ 
  icon = <Users className="w-7 h-7 text-slate-400" />, 
  title, 
  description, 
  ctaText, 
  onCtaClick 
}: { 
  icon?: React.ReactNode; 
  title: string; 
  description: string; 
  ctaText?: string; 
  onCtaClick?: () => void; 
}) {
  return (
    <div id="empty-table-state" className="flex flex-col items-center justify-center p-10 text-center bg-white border border-slate-150 rounded-2xl space-y-3.5 shadow-xs">
      <div className="p-3 bg-slate-50 rounded-full">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="text-sm font-bold text-slate-800">{title}</h4>
        <p className="text-xs text-slate-450 max-w-sm leading-relaxed">{description}</p>
      </div>
      {ctaText && onCtaClick && (
        <button 
          onClick={onCtaClick}
          className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer select-none"
        >
          <Plus className="w-3 h-3" />
          <span>{ctaText}</span>
        </button>
      )}
    </div>
  );
}

export function NoIntegrationState({ onConnectClick }: { onConnectClick?: () => void }) {
  return (
    <div id="no-integration-state" className="flex flex-col items-center justify-center p-8 text-center bg-slate-50/40 border border-slate-200/65 border-dashed rounded-2xl space-y-3">
      <Plug className="w-7 h-7 text-slate-400" />
      <div className="space-y-1">
        <h4 className="text-xs font-bold text-slate-700">Not Connected</h4>
        <p className="text-[10.5px] text-slate-450 max-w-xs leading-normal">
          This integration is inactive in this workspace. Set up API keys in Settings to activate.
        </p>
      </div>
      {onConnectClick && (
        <button 
          onClick={onConnectClick}
          className="px-3 py-1 bg-white hover:bg-slate-50 text-slate-650 font-bold text-[10px] border border-slate-200 rounded-lg transition-colors cursor-pointer select-none"
        >
          <Settings className="w-3.5 h-3.5 inline mr-1" />
          <span>Connect Integration</span>
        </button>
      )}
    </div>
  );
}

export function NoActivityState({ message = "No agent activity yet." }: { message?: string }) {
  return (
    <div id="no-activity-state" className="flex items-center gap-3 p-4 bg-slate-50/60 border border-slate-150 rounded-2xl text-slate-500 justify-center">
      <Activity className="w-4 h-4 text-slate-400 rotate-12" />
      <span className="text-xs leading-none font-medium text-slate-450">{message}</span>
    </div>
  );
}
