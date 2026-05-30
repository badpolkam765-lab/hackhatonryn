/**
 * Business Search Tools
 * Provides standard, self-describing operations on top of ElasticMcpClient,
 * executing dedicated filters and simulating indexing commands.
 */
import { ElasticMcpClient } from './elasticMcpClient';
import { McpSearchResult } from './mcpTypes';

export async function searchBusinessKnowledge(query: string): Promise<McpSearchResult[]> {
  const all = await ElasticMcpClient.searchAll(query);
  return all.filter((r) => r.sourceType === 'knowledge');
}

export async function searchCustomers(query: string): Promise<McpSearchResult[]> {
  const all = await ElasticMcpClient.searchAll(query);
  return all.filter((r) => r.sourceType === 'customers');
}

export async function searchCampaigns(query: string): Promise<McpSearchResult[]> {
  const all = await ElasticMcpClient.searchAll(query);
  return all.filter((r) => r.sourceType === 'campaigns');
}

export async function searchActivityLogs(query: string): Promise<McpSearchResult[]> {
  const all = await ElasticMcpClient.searchAll(query);
  return all.filter((r) => r.sourceType === 'activity');
}

export async function searchApprovalHistory(query: string): Promise<McpSearchResult[]> {
  const all = await ElasticMcpClient.searchAll(query);
  return all.filter((r) => r.sourceType === 'approvals');
}

export async function indexKnowledgeRule(rule: any): Promise<{ success: boolean; id: string }> {
  console.log('[Elastic MCP] Indexing knowledge rule rule:', rule);
  ElasticMcpClient.incrementIndexedCount(1);
  return { success: true, id: rule.id || `rule_ndx_${Date.now()}` };
}

export async function indexCustomer(customer: any): Promise<{ success: boolean; id: string }> {
  console.log('[Elastic MCP] Indexing lead customer:', customer);
  ElasticMcpClient.incrementIndexedCount(1);
  return { success: true, id: customer.id || `cust_ndx_${Date.now()}` };
}

export async function indexCampaign(campaign: any): Promise<{ success: boolean; id: string }> {
  console.log('[Elastic MCP] Indexing campaign:', campaign);
  ElasticMcpClient.incrementIndexedCount(1);
  return { success: true, id: campaign.id || `camp_ndx_${Date.now()}` };
}

export async function indexActivityLog(log: any): Promise<{ success: boolean; id: string }> {
  console.log('[Elastic MCP] Indexing log:', log);
  ElasticMcpClient.incrementIndexedCount(1);
  return { success: true, id: log.id || `log_ndx_${Date.now()}` };
}
