import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ListTodo,
  Columns,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  User,
  ArrowRight,
  Filter,
  Sparkles,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { AIAgent } from '../types';
import { EmptyTableState } from './EmptyStates';

export interface Task {
  id: string;
  title: string;
  agentId: string;
  agentName: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Backlog' | 'Planning' | 'Executing' | 'Waiting Approval' | 'Done';
  source: string;
}

interface TasksPageProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  agents: AIAgent[];
  onAddTask: (task: Omit<Task, 'id' | 'source'>) => void;
  searchTerm?: string;
}

export default function TasksPage({ tasks, setTasks, agents, onAddTask, searchTerm = "" }: TasksPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [localSearch, setLocalSearch] = useState("");

  // Form states
  const [newTitle, setNewTitle] = useState("");
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id || "ceo");
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [newDueDate, setNewDueDate] = useState("Today");
  const [newStatus, setNewStatus] = useState<'Backlog' | 'Planning' | 'Executing' | 'Waiting Approval' | 'Done'>('Planning');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const matchedAgent = agents.find(a => a.id === selectedAgentId);
    onAddTask({
      title: newTitle,
      agentId: selectedAgentId,
      agentName: matchedAgent ? `${matchedAgent.name} (${matchedAgent.role.split(' ')[0]})` : "CEO Agent",
      priority: newPriority,
      dueDate: newDueDate,
      status: newStatus
    });

    // Reset
    setNewTitle("");
    setIsModalOpen(false);
  };

  const toggleTaskStatusComplete = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, status: t.status === 'Done' ? 'Planning' : 'Done' };
      }
      return t;
    }));
  };

  const changeTaskStatus = (id: string, status: Task['status']) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, status };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Combine parent search with local search
  const effectiveSearch = (searchTerm || localSearch).toLowerCase();

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(effectiveSearch) || t.agentName.toLowerCase().includes(effectiveSearch);
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const getPriorityColor = (p: Task['priority']) => {
    switch (p) {
      case 'High': return 'bg-rose-50 border-rose-100 text-rose-700';
      case 'Medium': return 'bg-amber-50 border-amber-105 text-amber-700';
      case 'Low': return 'bg-slate-50 border-slate-200 text-slate-600';
    }
  };

  const getStatusColor = (s: Task['status']) => {
    switch (s) {
      case 'Backlog': return 'bg-slate-100 text-slate-500 border-slate-200';
      case 'Planning': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Executing': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Waiting Approval': return 'bg-amber-50 text-amber-700 border-amber-120 animate-pulse';
      case 'Done': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    }
  };

  const columns: Array<Task['status']> = ['Backlog', 'Planning', 'Executing', 'Waiting Approval', 'Done'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ListTodo className="w-6 h-6 text-[#2563EB]" /> AI Workforce Task Backlog
          </h1>
          <p className="text-xs text-slate-500 mt-1">Track actions scheduled, negotiated, and completed by your automated team.</p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* View Toggles */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'kanban' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'list' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ListTodo className="w-3.5 h-3.5" />
              <span className="hidden md:inline">List View</span>
            </button>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer ml-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Control Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="sm:col-span-5 relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter current task queue..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 text-slate-800 focus:outline-hidden focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="sm:col-span-4 flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider shrink-0">Priority:</span>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="w-full text-xs py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-hidden"
          >
            <option value="All">All Priorities</option>
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">⚪ Low</option>
          </select>
        </div>

        <div className="sm:col-span-3 text-right">
          <span className="text-[11px] font-mono text-slate-400">
            Total Queue: <span className="font-bold text-slate-700">{filteredTasks.length} tasks</span>
          </span>
        </div>
      </div>

      {/* Main Kanban Board View */}
      {tasks.length === 0 ? (
        <EmptyTableState
          icon={<ListTodo className="w-8 h-8 text-slate-400" />}
          title="No Tasks in Backlog"
          description="Create your first operations task or enable Hackathon Demo Mode to see sample agent tasks."
          ctaText="Create First Task"
          onCtaClick={() => setIsModalOpen(true)}
        />
      ) : viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
          {columns.map((colName) => {
            const columnTasks = filteredTasks.filter(t => t.status === colName);
            return (
              <div key={colName} className="min-w-[220px] bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex flex-col h-[520px]">
                {/* Column Title Header */}
                <div className="flex justify-between items-center pb-2 mb-3 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${
                      colName === 'Done' ? 'bg-emerald-500' :
                      colName === 'Executing' ? 'bg-purple-500' :
                      colName === 'Waiting Approval' ? 'bg-amber-500 animate-pulse' :
                      colName === 'Planning' ? 'bg-blue-500' : 'bg-slate-400'
                    }`} />
                    <span className="text-xs font-bold text-slate-800">{colName}</span>
                  </div>
                  <span className="text-[10px] font-bold font-mono text-slate-400 bg-white border border-slate-150 px-1.5 py-0.5 rounded-md leading-none">
                    {columnTasks.length}
                  </span>
                </div>

                {/* Column Tasks Container */}
                <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
                  {columnTasks.length === 0 ? (
                    <div className="h-24 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-[10px] font-medium p-3 text-center">
                      No tasks in {colName}
                    </div>
                  ) : (
                    columnTasks.map((task) => (
                      <motion.div
                        key={task.id}
                        whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)' }}
                        className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3 text-left relative group cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <button
                            onClick={() => toggleTaskStatusComplete(task.id)}
                            className="shrink-0 mt-0.5 w-4 h-4 rounded-full border border-slate-350 hover:border-blue-500 flex items-center justify-center transition-all"
                          >
                            {task.status === 'Done' && (
                              <div className="w-2.5 h-2.5 rounded-full bg-emerald-550" />
                            )}
                          </button>
                          <h4 className={`text-xs font-bold leading-normal flex-1 text-slate-800 ${
                            task.status === 'Done' ? 'line-through text-slate-400' : ''
                          }`}>
                            {task.title}
                          </h4>
                        </div>

                        {/* Assignee pill */}
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span className="font-semibold text-slate-500 truncate max-w-[120px] inline-flex items-center gap-1">
                            <User className="w-3 h-3 text-slate-400 shrink-0" />
                            {task.agentName}
                          </span>
                          <span className="font-mono text-slate-400 shrink-0">{task.dueDate}</span>
                        </div>

                        {/* Priority and Action row */}
                        <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                          <span className={`text-[9px] font-black uppercase font-mono px-2 py-0.5 rounded border leading-none ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>

                          <div className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
                            <select
                              value={task.status}
                              onChange={(e) => changeTaskStatus(task.id, e.target.value as any)}
                              className="text-[9px] font-bold font-mono bg-slate-50 border border-slate-200 py-0.5 px-1 rounded hover:bg-slate-100 focus:outline-hidden text-slate-600"
                            >
                              {columns.map(c => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>

                            <button
                              onClick={() => deleteTask(task.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer rounded"
                              title="Delete Task"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <span className="absolute bottom-1 right-1 px-1.5 text-[8px] text-slate-400 font-mono scale-[0.8] tracking-widest uppercase opacity-45 block">
                          AI
                        </span>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-55/60 border-b border-slate-200 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                  <th className="p-4 w-10">Icon</th>
                  <th className="p-4">Task Name</th>
                  <th className="p-4">Assigned Agent</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Due Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-emerald-600">Source</th>
                  <th className="p-4 text-right w-20">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 hover:divide-slate-200/50">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-400 text-xs">
                      No matching queue items detected. Try expanding your filters.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => (
                    <tr key={task.id} className="text-xs hover:bg-slate-50/40 transition-colors">
                      <td className="p-4">
                        <button
                          onClick={() => toggleTaskStatusComplete(task.id)}
                          className="w-4.5 h-4.5 rounded-full border border-slate-350 hover:border-blue-500 flex items-center justify-center transition-all bg-white"
                        >
                          {task.status === 'Done' && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-50 shrink-0" />
                          )}
                        </button>
                      </td>
                      <td className="p-4">
                        <span className={`font-bold text-slate-800 ${task.status === 'Done' ? 'line-through text-slate-400' : ''}`}>
                          {task.title}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-medium text-[#475569]">
                        {task.agentName}
                      </td>
                      <td className="p-4">
                        <span className={`text-[9.5px] font-black uppercase font-mono px-2 py-0.5 rounded border leading-none ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-slate-600">
                        {task.dueDate}
                      </td>
                      <td className="p-4">
                        <span className={`text-[9.5px] font-black uppercase font-mono px-2 py-0.5 rounded border leading-none ${getStatusColor(task.status)}`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-[10px] text-indigo-500 font-extrabold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
                        <span>{task.source}</span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <select
                            value={task.status}
                            onChange={(e) => changeTaskStatus(task.id, e.target.value as any)}
                            className="text-[10px] font-bold font-mono bg-white border border-slate-200 py-1 px-2 rounded-lg text-slate-600"
                          >
                            {columns.map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-rose-200 text-slate-400 hover:text-rose-650 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Slide-Up Modal Dialog: Creating New Task */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl border border-slate-200 p-6 max-w-md w-full shadow-2xl text-left"
          >
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-1.5">
                <Plus className="w-4.5 h-4.5 text-blue-600" /> Spawn Operational task
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded bg-slate-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono block">Task Objective</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Conduct WhatsApp customer satisfaction follow-up..."
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-hidden focus:border-blue-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono block">Assignee Agent</label>
                  <select
                    value={selectedAgentId}
                    onChange={(e) => setSelectedAgentId(e.target.value)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    {agents.map(a => (
                      <option key={a.id} value={a.id}>@{a.name} ({a.role.split(' ')[0]})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono block">Due Date</label>
                  <input
                    type="text"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono block">Priority Factor</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    <option value="High">🔴 High</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="Low">⚪ Low</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono block">Initial Column</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                    className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    <option value="Backlog">Backlog</option>
                    <option value="Planning">Planning</option>
                    <option value="Executing">Executing</option>
                    <option value="Waiting Approval">Waiting Approval</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-3 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md text-center"
              >
                Launch Task &rarr;
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}

function X(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      className={props.className}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
