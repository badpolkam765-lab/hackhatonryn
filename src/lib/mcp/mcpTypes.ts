/**
 * Model Context Protocol (MCP) Types Configuration
 * Aligns custom Partner Elastic MCP endpoints and schema objects.
 */

export interface McpSearchResult {
  id: string;
  sourceType: 'knowledge' | 'customers' | 'campaigns' | 'activity' | 'approvals';
  relevanceScore: number; // Decimal representing match confidence e.g. 0.94
  title: string;
  snippet: string;
  lastUpdated: string;
}

export interface ElasticMcpConfig {
  elasticMcpUrl: string;
  apiKey: string;
  indexPrefix: string;
}
