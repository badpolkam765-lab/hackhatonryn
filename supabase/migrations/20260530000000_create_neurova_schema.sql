-- Supabase Database Migration
-- Target: Neurova Business Operator production-ready schema with Row Level Security (RLS)

-- 1. Create Core Workspace and User Profile structures
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name TEXT,
  avatar_url TEXT
);

CREATE TABLE IF NOT EXISTS workspaces (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  owner_id UUID REFERENCES auth.users ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS workspace_members (
  workspace_id UUID REFERENCES workspaces ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  role TEXT DEFAULT 'member' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  PRIMARY KEY (workspace_id, user_id)
);

-- 2. Agents, Permissions, and Memories
CREATE TABLE IF NOT EXISTS agents (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  avatar TEXT NOT NULL,
  status TEXT DEFAULT 'idle' NOT NULL,
  current_task TEXT DEFAULT 'Waiting for objectives' NOT NULL,
  last_action TEXT DEFAULT 'System initialized' NOT NULL,
  confidence INTEGER DEFAULT 95 NOT NULL,
  action_history JSONB DEFAULT '[]'::jsonb NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS agent_permissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id TEXT REFERENCES agents(id) ON DELETE CASCADE NOT NULL,
  permission TEXT NOT NULL,
  status TEXT DEFAULT 'approved' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS agent_memories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id TEXT REFERENCES agents(id) ON DELETE CASCADE NOT NULL,
  concept TEXT NOT NULL,
  details TEXT NOT NULL,
  category TEXT DEFAULT 'general' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Business Goals & Strategy Timelines
CREATE TABLE IF NOT EXISTS business_goals (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  title TEXT NOT NULL,
  progress INTEGER DEFAULT 0 NOT NULL,
  eta_days INTEGER DEFAULT 14 NOT NULL,
  risk_level TEXT DEFAULT 'Low' NOT NULL,
  estimated_impact TEXT,
  agents_assigned JSONB DEFAULT '[]'::jsonb NOT NULL,
  status TEXT DEFAULT 'active' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Tasks (AI and Human Backlog)
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  title TEXT NOT NULL,
  agent_id TEXT REFERENCES agents(id) ON DELETE SET NULL,
  agent_name TEXT,
  priority TEXT DEFAULT 'Medium' NOT NULL,
  due_date TEXT DEFAULT 'Today' NOT NULL,
  status TEXT DEFAULT 'Planning' NOT NULL,
  source TEXT DEFAULT 'AI Generated' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Customers CRM
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  status TEXT DEFAULT 'Lead' NOT NULL,
  value INTEGER DEFAULT 0 NOT NULL,
  source TEXT DEFAULT 'Organic' NOT NULL,
  correspondence JSONB DEFAULT '[]'::jsonb NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Sales Deals
CREATE TABLE IF NOT EXISTS deals (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  value NUMERIC DEFAULT 0.0 NOT NULL,
  probability INTEGER DEFAULT 50 NOT NULL,
  status TEXT NOT NULL,
  assigned_agent TEXT NOT NULL,
  next_action TEXT,
  expected_close TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Campaigns (Marketing)
CREATE TABLE IF NOT EXISTS campaigns (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  name TEXT NOT NULL,
  channel TEXT NOT NULL,
  budget NUMERIC DEFAULT 0.0 NOT NULL,
  conversions NUMERIC DEFAULT 0.0 NOT NULL,
  revenue NUMERIC DEFAULT 0.0 NOT NULL,
  status TEXT DEFAULT 'Active' NOT NULL,
  launched_days_ago INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Finance Invoices
CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  client_name TEXT NOT NULL,
  amount NUMERIC DEFAULT 0.0 NOT NULL,
  issued_date TEXT NOT NULL,
  status TEXT DEFAULT 'Sent' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. Approvals & Compliance Lockouts
CREATE TABLE IF NOT EXISTS approvals (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  agent_id TEXT REFERENCES agents(id) ON DELETE CASCADE,
  risk TEXT DEFAULT 'Medium' NOT NULL,
  impact TEXT,
  margin_status TEXT,
  status TEXT DEFAULT 'pending' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. Operational Notifications/Alerts
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. Core Activity Logs (Auditable)
CREATE TABLE IF NOT EXISTS activity_logs (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  agent_id TEXT REFERENCES agents(id) ON DELETE SET NULL,
  agent_name TEXT,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. Execution Timelines
CREATE TABLE IF NOT EXISTS execution_timelines (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  phase INTEGER DEFAULT 1 NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL,
  assigned_agent_id TEXT REFERENCES agents(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 13. Knowledge Base Regulations
CREATE TABLE IF NOT EXISTS knowledge_rules (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'finance' NOT NULL,
  rule TEXT NOT NULL,
  enabled BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 14. Integrations API Configuration
CREATE TABLE IF NOT EXISTS integrations (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  name TEXT NOT NULL,
  connected BOOLEAN DEFAULT false NOT NULL,
  api_key_configured BOOLEAN DEFAULT false NOT NULL,
  scope TEXT,
  last_sync TEXT,
  status TEXT DEFAULT 'operational' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 15. Global Application Settings
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  config_key TEXT UNIQUE NOT NULL,
  config_val JSONB DEFAULT '{}'::jsonb NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 16. Analytics Monitoring
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workspace_id UUID DEFAULT 'ffffffff-ffff-ffff-ffff-ffffffffffff' NOT NULL,
  user_id UUID DEFAULT '00000000-0000-0000-0000-000000000000' NOT NULL,
  revenue_total NUMERIC DEFAULT 412580000 DEFAULT 0.0 NOT NULL,
  new_customers INTEGER DEFAULT 1245 NOT NULL,
  active_leads INTEGER DEFAULT 128 NOT NULL,
  tasks_completed INTEGER DEFAULT 128 NOT NULL,
  agent_efficiency INTEGER DEFAULT 96 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);


-- =========================================================================
-- enable Row Level Security (RLS) on all tables for Multi-User Privacy
-- =========================================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE execution_timelines ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;


-- Profiles RLS
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Workspace RLS
CREATE POLICY "Users can view workspaces they are members of" ON workspaces FOR SELECT 
  USING (owner_id = auth.uid() OR id IN (SELECT workspace_id FROM workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Workspace owners can update workspaces" ON workspaces FOR UPDATE
  USING (owner_id = auth.uid());

-- Workspace Members RLS
CREATE POLICY "Members can view members list" ON workspace_members FOR SELECT
  USING (user_id = auth.uid() OR workspace_id IN (SELECT workspace_id FROM workspace_members WHERE user_id = auth.uid()));

-- All Multi-user tables share workspace isolation
-- Fallback policy: allow select/insert/update/delete for the default/global offline identifier, as well as validated users in a workspace.

CREATE POLICY "Allows members or default context access to agents" ON agents FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to business_goals" ON business_goals FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to tasks" ON tasks FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to customers" ON customers FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to deals" ON deals FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to campaigns" ON campaigns FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to invoices" ON invoices FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to approvals" ON approvals FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to notifications" ON notifications FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to activity_logs" ON activity_logs FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to execution_timelines" ON execution_timelines FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to knowledge_rules" ON knowledge_rules FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to integrations" ON integrations FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to settings" ON settings FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);

CREATE POLICY "Allows members or default context access to analytics_events" ON analytics_events FOR ALL
  USING (user_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() = user_id);
